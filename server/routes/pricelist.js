import express from 'express';
const router = express.Router();

// Get all pricelist
router.get('/', async (req, res) => {
  try {
    res.json({ message: 'Get all pricelist' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create pricelist
router.post('/', async (req, res) => {
  try {
    res.json({ message: 'Create pricelist' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update pricelist
router.put('/:id', async (req, res) => {
  try {
    res.json({ message: 'Update pricelist' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete pricelist
router.delete('/:id', async (req, res) => {
  try {
    res.json({ message: 'Delete pricelist' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;