import express from 'express';
const router = express.Router();

// Get all pembayaran methods
router.get('/', async (req, res) => {
  try {
    res.json({ message: 'Get all pembayaran methods' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add pembayaran method
router.post('/', async (req, res) => {
  try {
    res.json({ message: 'Add pembayaran method' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update pembayaran method
router.put('/:id', async (req, res) => {
  try {
    res.json({ message: 'Update pembayaran method' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete pembayaran method
router.delete('/:id', async (req, res) => {
  try {
    res.json({ message: 'Delete pembayaran method' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;