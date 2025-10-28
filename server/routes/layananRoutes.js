import express from 'express';
import { verifyToken, isAdmin } from '../middleware/auth.js';
import Layanan from '../models/Layanan.js';

const router = express.Router();

// Get all layanan
router.get('/', async (req, res) => {
  try {
    const layanan = await Layanan.findAll();
    res.json(layanan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single layanan by ID
router.get('/:id', async (req, res) => {
  try {
    const layanan = await Layanan.findByPk(req.params.id);
    if (!layanan) {
      return res.status(404).json({ message: 'Layanan not found' });
    }
    res.json(layanan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new layanan (admin only)
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { nama, deskripsi, kategori } = req.body;
    const layanan = await Layanan.create({
      nama,
      deskripsi,
      kategori
    });
    res.status(201).json(layanan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update layanan (admin only)
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { nama, deskripsi, kategori } = req.body;
    const layanan = await Layanan.findByPk(req.params.id);
    
    if (!layanan) {
      return res.status(404).json({ message: 'Layanan not found' });
    }

    layanan.nama = nama || layanan.nama;
    layanan.deskripsi = deskripsi || layanan.deskripsi;
    layanan.kategori = kategori || layanan.kategori;

    await layanan.save();
    res.json(layanan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete layanan (admin only)
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const layanan = await Layanan.findByPk(req.params.id);
    if (!layanan) {
      return res.status(404).json({ message: 'Layanan not found' });
    }

    await layanan.destroy();
    res.json({ message: 'Layanan deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;