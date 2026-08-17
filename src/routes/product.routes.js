import express from 'express';
import { protect, authorize } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Public routes
router.get('/', async (req, res) => {
  try {
    const { Product } = await import('../models/index.js');
    const products = await Product.findAll({
      where: { status: 'active' },
      limit: 50,
    });
    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { Product } = await import('../models/index.js');
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get('/search', async (req, res) => {
  res.json({ success: true, data: [], message: 'Search endpoint - to be implemented' });
});

// Admin routes
router.post('/', protect, authorize('admin', 'super_admin'), async (req, res) => {
  res.json({ success: true, message: 'Create product - to be implemented' });
});

router.put('/:id', protect, authorize('admin', 'super_admin'), async (req, res) => {
  res.json({ success: true, message: 'Update product - to be implemented' });
});

router.delete('/:id', protect, authorize('admin', 'super_admin'), async (req, res) => {
  res.json({ success: true, message: 'Delete product - to be implemented' });
});

export default router;
