import { Router } from 'express';

import { bulkImportProducts } from '../controllers/internal-product.controller.js';
import { verifyAgentApiKey } from '../middlewares/agent-api-key.middleware.js';

const router = Router();

router.post('/products/bulk', verifyAgentApiKey, bulkImportProducts);

export default router;
