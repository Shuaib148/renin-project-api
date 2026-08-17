import express from 'express';
const router = express.Router();

router.get('/banners', async (req, res) => {
  res.json({ success: true, data: [] });
});

export default router;
