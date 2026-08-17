import express from 'express';
const router = express.Router();

router.get('/', async (req, res) => {
  res.json({ success: true, data: [], message: 'Categories list' });
});

router.get('/:id', async (req, res) => {
  res.json({ success: true, data: {}, message: 'Category details' });
});

export default router;
