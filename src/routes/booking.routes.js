import express from 'express';
import { protect } from '../middlewares/auth.middleware.js';
const router = express.Router();

router.get('/', protect, async (req, res) => {
  res.json({ success: true, data: [], message: 'Bookings list' });
});

router.post('/', protect, async (req, res) => {
  res.json({ success: true, message: 'Create booking' });
});

router.post('/calculate-price', async (req, res) => {
  res.json({ success: true, data: { price: 0 }, message: 'Price calculation' });
});

export default router;
