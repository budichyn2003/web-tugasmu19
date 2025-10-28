import express from 'express';
const router = express.Router();

// Create proyek order
router.post('/', async (req, res) => {
  try {
    res.json({ message: 'Create proyek order' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all proyek (admin only)
router.get('/', async (req, res) => {
  try {
    res.json({ message: 'Get all proyek' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update proyek status
router.put('/:id', async (req, res) => {
  try {
    res.json({ message: 'Update proyek status' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;