import express from 'express';
const router = express.Router();

// Create tugas order
router.post('/', async (req, res) => {
  try {
    res.json({ message: 'Create tugas order' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all tugas (admin only)
router.get('/', async (req, res) => {
  try {
    res.json({ message: 'Get all tugas' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update tugas status
router.put('/:id', async (req, res) => {
  try {
    res.json({ message: 'Update tugas status' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;