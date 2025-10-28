import express from 'express';
import { verifyToken, isAdmin } from '../middleware/auth.js';
import Pembayaran from '../models/Pembayaran.js';

const router = express.Router();

// Get all pembayaran records
router.get('/', verifyToken, async (req, res) => {
  try {
    const pembayaran = await Pembayaran.findAll();
    res.json(pembayaran);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get pembayaran by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const pembayaran = await Pembayaran.findByPk(req.params.id);
    if (!pembayaran) {
      return res.status(404).json({ message: 'Pembayaran not found' });
    }
    res.json(pembayaran);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new pembayaran record
router.post('/', verifyToken, async (req, res) => {
  try {
    const { 
      jumlah,
      metodePembayaran,
      status,
      buktiPembayaran,
      tanggalPembayaran,
      proyekId 
    } = req.body;

    const pembayaran = await Pembayaran.create({
      jumlah,
      metodePembayaran,
      status,
      buktiPembayaran,
      tanggalPembayaran,
      proyekId
    });

    res.status(201).json(pembayaran);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update pembayaran status (admin only)
router.put('/:id/status', verifyToken, isAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const pembayaran = await Pembayaran.findByPk(req.params.id);
    
    if (!pembayaran) {
      return res.status(404).json({ message: 'Pembayaran not found' });
    }

    pembayaran.status = status;
    await pembayaran.save();
    
    res.json(pembayaran);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update pembayaran details
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { 
      jumlah,
      metodePembayaran,
      buktiPembayaran,
      tanggalPembayaran 
    } = req.body;
    
    const pembayaran = await Pembayaran.findByPk(req.params.id);
    
    if (!pembayaran) {
      return res.status(404).json({ message: 'Pembayaran not found' });
    }

    pembayaran.jumlah = jumlah || pembayaran.jumlah;
    pembayaran.metodePembayaran = metodePembayaran || pembayaran.metodePembayaran;
    pembayaran.buktiPembayaran = buktiPembayaran || pembayaran.buktiPembayaran;
    pembayaran.tanggalPembayaran = tanggalPembayaran || pembayaran.tanggalPembayaran;

    await pembayaran.save();
    res.json(pembayaran);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete pembayaran record (admin only)
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const pembayaran = await Pembayaran.findByPk(req.params.id);
    if (!pembayaran) {
      return res.status(404).json({ message: 'Pembayaran not found' });
    }

    await pembayaran.destroy();
    res.json({ message: 'Pembayaran deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;