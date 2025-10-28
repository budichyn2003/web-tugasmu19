import express from 'express';
const router = express.Router();

// Get all layanan
router.get('/', async (req, res) => {
  try {
    res.json({ message: 'Get all layanan' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create layanan
router.post('/', async (req, res) => {
  try {
    res.json({ message: 'Create layanan' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update layanan
router.put('/:id', async (req, res) => {
  try {
    res.json({ message: 'Update layanan' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete layanan
router.delete('/:id', async (req, res) => {
  try {
    res.json({ message: 'Delete layanan' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;