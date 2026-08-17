import express from 'express';
import { protect, authorize } from '../middlewares/auth.middleware.js';
const router = express.Router();

router.use(protect);
router.use(authorize('admin', 'super_admin'));

router.get('/dashboard', async (req, res) => {
  res.json({ success: true, data: { stats: {} } });
});

export default router;
