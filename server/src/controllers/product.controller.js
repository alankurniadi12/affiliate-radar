import {
  getProductById,
  getProducts
} from '../services/product.service.js';

export const listProducts = async (req, res, next) => {
  try {
    const result = await getProducts(req.query);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const showProduct = async (req, res, next) => {
  try {
    const product = await getProductById(req.params.id);

    res.status(200).json({
      data: product
    });
  } catch (error) {
    next(error);
  }
};
