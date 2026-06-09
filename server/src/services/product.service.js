import mongoose from 'mongoose';

import { PRODUCT_CATEGORY_DEFINITIONS } from '../constants/product-categories.js';
import Product from '../models/product.model.js';
import { AppError } from '../utils/app-error.js';

const SORT_OPTIONS = {
  latest: { createdAt: -1 },
  viral: { viralPotential: -1, createdAt: -1 },
  adsScore: { adFeasibilityScore: -1, createdAt: -1 }
};

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const findCategoryDefinition = (category) =>
  PRODUCT_CATEGORY_DEFINITIONS.find((definition) => definition.label.toLowerCase() === category.trim().toLowerCase());

const buildCategoryRegex = (category) => {
  const definition = findCategoryDefinition(category);
  const keywords = definition?.keywords || [category];

  return keywords.map(escapeRegExp).join('|');
};

const buildProductFilter = (query, options = {}) => {
  const filter = {};

  if (query.search) {
    const search = query.search.trim();
    filter.$or = [
      { productName: { $regex: search, $options: 'i' } },
      { normalizedProductName: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } }
    ];
  }

  if (query.category && !options.excludeCategory) {
    filter.category = { $regex: buildCategoryRegex(query.category), $options: 'i' };
  }

  if (query.competition) {
    filter.competition = { $regex: query.competition.trim(), $options: 'i' };
  }

  return filter;
};

const parsePagination = (query) => {
  const page = Math.max(Number.parseInt(query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(Number.parseInt(query.limit, 10) || 20, 1), 100);
  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

export const getProducts = async (query) => {
  const filter = buildProductFilter(query);
  const categoryCountFilter = buildProductFilter(query, { excludeCategory: true });
  const { page, limit, skip } = parsePagination(query);
  const sort = SORT_OPTIONS[query.sort] || SORT_OPTIONS.latest;

  const categoryCountTasks = PRODUCT_CATEGORY_DEFINITIONS.map(async (definition) => ({
    category: definition.label,
    total: await Product.countDocuments({
      ...categoryCountFilter,
      category: { $regex: buildCategoryRegex(definition.label), $options: 'i' }
    })
  }));

  const [data, total, categoryCounts] = await Promise.all([
    Product.find(filter).select('-status -trend').sort(sort).skip(skip).limit(limit),
    Product.countDocuments(filter),
    Promise.all(categoryCountTasks)
  ]);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      categoryCounts
    }
  };
};

export const getProductById = async (id) => {
  const filter = mongoose.isValidObjectId(id) ? { _id: id } : { productId: id };
  const product = await Product.findOne(filter).select('-status -trend');

  if (!product) {
    throw new AppError('Product not found', 404);
  }

  return product;
};
