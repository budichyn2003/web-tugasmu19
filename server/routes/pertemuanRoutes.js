import express from 'express';
import { verifyToken, isAdmin } from '../middleware/auth.js';
import Pertemuan from '../models/Pertemuan.js';

const router = express.Router();

// Get all pertemuan
router.get('/', verifyToken, async (req, res) => {
  try {
    const pertemuan = await Pertemuan.findAll({
      order: [['tanggal', 'DESC']]
    });
    res.json(pertemuan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get pertemuan by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const pertemuan = await Pertemuan.findByPk(req.params.id);
    if (!pertemuan) {
      return res.status(404).json({ message: 'Pertemuan not found' });
    }
    res.json(pertemuan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get pertemuan by proyek ID
router.get('/proyek/:proyekId', verifyToken, async (req, res) => {
  try {
    const pertemuan = await Pertemuan.findAll({
      where: { proyekId: req.params.proyekId },
      order: [['tanggal', 'DESC']]
    });
    res.json(pertemuan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new pertemuan
router.post('/', verifyToken, async (req, res) => {
  try {
    const {
      proyekId,
      tanggal,
      waktuMulai,
      waktuSelesai,
      lokasi,
      linkMeet,
      status,
      catatan
    } = req.body;

    const pertemuan = await Pertemuan.create({
      proyekId,
      tanggal,
      waktuMulai,
      waktuSelesai,
      lokasi,
      linkMeet,
      status,
      catatan
    });

    res.status(201).json(pertemuan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update pertemuan
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const {
      tanggal,
      waktuMulai,
      waktuSelesai,
      lokasi,
      linkMeet,
      status,
      catatan
    } = req.body;

    const pertemuan = await Pertemuan.findByPk(req.params.id);
    
    if (!pertemuan) {
      return res.status(404).json({ message: 'Pertemuan not found' });
    }

    pertemuan.tanggal = tanggal || pertemuan.tanggal;
    pertemuan.waktuMulai = waktuMulai || pertemuan.waktuMulai;
    pertemuan.waktuSelesai = waktuSelesai || pertemuan.waktuSelesai;
    pertemuan.lokasi = lokasi || pertemuan.lokasi;
    pertemuan.linkMeet = linkMeet || pertemuan.linkMeet;
    pertemuan.status = status || pertemuan.status;
    pertemuan.catatan = catatan || pertemuan.catatan;

    await pertemuan.save();
    res.json(pertemuan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update pertemuan status
router.patch('/:id/status', verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    const pertemuan = await Pertemuan.findByPk(req.params.id);
    
    if (!pertemuan) {
      return res.status(404).json({ message: 'Pertemuan not found' });
    }

    pertemuan.status = status;
    await pertemuan.save();
    
    res.json(pertemuan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete pertemuan
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const pertemuan = await Pertemuan.findByPk(req.params.id);
    if (!pertemuan) {
      return res.status(404).json({ message: 'Pertemuan not found' });
    }

    await pertemuan.destroy();
    res.json({ message: 'Pertemuan deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;