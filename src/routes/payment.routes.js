import express from 'express';
import { protect } from '../middlewares/auth.middleware.js';
const router = express.Router();

router.post('/create', protect, async (req, res) => {
  res.json({ success: true, message: 'Payment creation' });
});

export default router;
