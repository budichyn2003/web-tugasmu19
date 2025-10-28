import express from 'express';
const router = express.Router();

// Create pertemuan
router.post('/', async (req, res) => {
  try {
    res.json({ message: 'Create pertemuan' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all pertemuan (admin only)
router.get('/', async (req, res) => {
  try {
    res.json({ message: 'Get all pertemuan' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update pertemuan status
router.put('/:id', async (req, res) => {
  try {
    res.json({ message: 'Update pertemuan status' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;