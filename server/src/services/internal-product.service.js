import Product from '../models/product.model.js';
import { AppError } from '../utils/app-error.js';
import { generateProductId } from '../utils/product-id.js';
import { normalizeProductName } from '../utils/product-normalizer.js';

const REQUIRED_PRODUCT_FIELDS = [
  'productName',
  'category',
  'viralPotential',
  'sellingReason',
  'competition',
  'adFeasibilityScore',
  'targetAudience',
  'firstThreeSecondHook',
  'imagePrompt1',
  'videoPrompt1',
  'shortCaption'
];

const validateRequiredFields = (product, index) => {
  const missingFields = REQUIRED_PRODUCT_FIELDS.filter((field) => {
    const value = product[field];
    return value === undefined || value === null || value === '';
  });

  if (missingFields.length > 0) {
    throw new AppError(
      `Product at index ${index} is missing required fields: ${missingFields.join(', ')}`,
      400
    );
  }
};

const normalizeProductPayload = (product, index) => {
  validateRequiredFields(product, index);

  const researchDate = product.researchDate ? new Date(product.researchDate) : new Date();

  if (Number.isNaN(researchDate.getTime())) {
    throw new AppError(`Product at index ${index} has invalid researchDate`, 400);
  }

  return {
    researchDate,
    productName: product.productName,
    category: product.category,
    viralPotential: product.viralPotential,
    sellingReason: product.sellingReason,
    competition: product.competition,
    adFeasibilityScore: product.adFeasibilityScore,
    targetAudience: product.targetAudience,
    firstThreeSecondHook: product.firstThreeSecondHook,
    imagePrompt1: product.imagePrompt1,
    videoPrompt1: product.videoPrompt1,
    imagePrompt2: product.imagePrompt2 || '',
    videoPrompt2: product.videoPrompt2 || '',
    imagePrompt3: product.imagePrompt3 || '',
    videoPrompt3: product.videoPrompt3 || '',
    shortCaption: product.shortCaption,
    overlayTextIdeas: product.overlayTextIdeas || '',
    imageUrl: product.imageUrl || '',
    source: product.source || 'hermes-agent'
  };
};

const createProductFromAgentPayload = async (product, index) => {
  const normalizedPayload = normalizeProductPayload(product, index);
  const normalizedProductName = normalizeProductName(normalizedPayload.productName);

  if (!normalizedProductName) {
    throw new AppError(`Product at index ${index} has invalid productName`, 400);
  }

  return Product.create({
    ...normalizedPayload,
    productId: generateProductId(),
    normalizedProductName
  });
};

export const importProducts = async (products) => {
  if (!Array.isArray(products) || products.length === 0) {
    throw new AppError('Products must be a non-empty array', 400);
  }

  const insertedProducts = [];

  for (const [index, product] of products.entries()) {
    const insertedProduct = await createProductFromAgentPayload(product, index);
    insertedProducts.push(insertedProduct);
  }

  return insertedProducts;
};
