import { Router } from 'express';

import {
  listProducts,
  showProduct
} from '../controllers/product.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = Router();

router.use(protect);

router.get('/', listProducts);
router.get('/:id', showProduct);

export default router;
