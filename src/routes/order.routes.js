import express from 'express';
import { protect } from '../middlewares/auth.middleware.js';
const router = express.Router();

router.get('/', protect, async (req, res) => {
  res.json({ success: true, data: [], message: 'Orders list' });
});

router.get('/:id', protect, async (req, res) => {
  res.json({ success: true, data: {}, message: 'Order details' });
});

router.post('/', protect, async (req, res) => {
  res.json({ success: true, message: 'Create order' });
});

export default router;
