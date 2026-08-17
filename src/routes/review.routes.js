import express from 'express';
import { protect } from '../middlewares/auth.middleware.js';
const router = express.Router();

router.get('/product/:productId', async (req, res) => {
  res.json({ success: true, data: [] });
});

router.post('/', protect, async (req, res) => {
  res.json({ success: true, message: 'Review created' });
});

export default router;
