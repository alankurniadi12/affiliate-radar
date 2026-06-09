import { importProducts } from '../services/internal-product.service.js';

export const bulkImportProducts = async (req, res, next) => {
  try {
    const products = await importProducts(req.body.products);

    res.status(201).json({
      message: 'Products imported successfully',
      inserted: products.length,
      data: products
    });
  } catch (error) {
    next(error);
  }
};
