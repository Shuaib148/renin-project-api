import express from 'express';
import { protect } from '../middlewares/auth.middleware.js';
const router = express.Router();

router.post('/validate', protect, async (req, res) => {
  res.json({ success: true, message: 'Coupon validation' });
});

export default router;
