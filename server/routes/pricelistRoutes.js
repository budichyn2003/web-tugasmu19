import express from 'express';
import { verifyToken, isAdmin } from '../middleware/auth.js';
import Pricelist from '../models/Pricelist.js';
import Layanan from '../models/Layanan.js';

const router = express.Router();

// Get all pricelist items
router.get('/', async (req, res) => {
  try {
    const pricelist = await Pricelist.findAll({
      include: [{
        model: Layanan,
        attributes: ['nama', 'kategori']
      }]
    });
    res.json(pricelist);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get pricelist by layanan ID
router.get('/layanan/:layananId', async (req, res) => {
  try {
    const pricelist = await Pricelist.findAll({
      where: { layananId: req.params.layananId },
      include: [{
        model: Layanan,
        attributes: ['nama', 'kategori']
      }]
    });
    res.json(pricelist);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new pricelist item (admin only)
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { layananId, nama, deskripsi, harga } = req.body;
    const pricelist = await Pricelist.create({
      layananId,
      nama,
      deskripsi,
      harga
    });
    
    const pricelistWithLayanan = await Pricelist.findByPk(pricelist.id, {
      include: [{
        model: Layanan,
        attributes: ['nama', 'kategori']
      }]
    });
    
    res.status(201).json(pricelistWithLayanan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update pricelist item (admin only)
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { nama, deskripsi, harga, layananId } = req.body;
    const pricelist = await Pricelist.findByPk(req.params.id);
    
    if (!pricelist) {
      return res.status(404).json({ message: 'Pricelist item not found' });
    }

    pricelist.nama = nama || pricelist.nama;
    pricelist.deskripsi = deskripsi || pricelist.deskripsi;
    pricelist.harga = harga || pricelist.harga;
    if (layananId) pricelist.layananId = layananId;

    await pricelist.save();
    
    const updatedPricelist = await Pricelist.findByPk(pricelist.id, {
      include: [{
        model: Layanan,
        attributes: ['nama', 'kategori']
      }]
    });
    
    res.json(updatedPricelist);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete pricelist item (admin only)
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const pricelist = await Pricelist.findByPk(req.params.id);
    if (!pricelist) {
      return res.status(404).json({ message: 'Pricelist item not found' });
    }

    await pricelist.destroy();
    res.json({ message: 'Pricelist item deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;