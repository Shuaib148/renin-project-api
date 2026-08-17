import express from 'express';
import { protect } from '../middlewares/auth.middleware.js';
const router = express.Router();

router.get('/', protect, async (req, res) => {
  res.json({ success: true, data: [] });
});

router.post('/', protect, async (req, res) => {
  res.json({ success: true, message: 'Address created' });
});

export default router;
