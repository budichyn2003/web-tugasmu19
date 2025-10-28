import express from 'express';
import { verifyToken, isAdmin } from '../middleware/auth.js';
import Proyek from '../models/Proyek.js';
import Tugas from '../models/Tugas.js';
import Pertemuan from '../models/Pertemuan.js';
import Pembayaran from '../models/Pembayaran.js';

const router = express.Router();

// Get all proyek
router.get('/', verifyToken, async (req, res) => {
  try {
    const proyek = await Proyek.findAll({
      include: [
        { model: Tugas },
        { model: Pertemuan },
        { model: Pembayaran }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(proyek);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get proyek by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const proyek = await Proyek.findByPk(req.params.id, {
      include: [
        { model: Tugas },
        { model: Pertemuan },
        { model: Pembayaran }
      ]
    });
    
    if (!proyek) {
      return res.status(404).json({ message: 'Proyek not found' });
    }
    
    res.json(proyek);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new proyek
router.post('/', verifyToken, async (req, res) => {
  try {
    const {
      nama,
      deskripsi,
      kategori,
      deadline,
      status,
      adminId,
      namaPelanggan,
      emailPelanggan,
      teleponPelanggan,
      institusiPelanggan
    } = req.body;

    const proyek = await Proyek.create({
      nama,
      deskripsi,
      kategori,
      deadline,
      status,
      adminId,
      namaPelanggan,
      emailPelanggan,
      teleponPelanggan,
      institusiPelanggan
    });

    res.status(201).json(proyek);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update proyek
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const {
      nama,
      deskripsi,
      kategori,
      deadline,
      status,
      adminId,
      namaPelanggan,
      emailPelanggan,
      teleponPelanggan,
      institusiPelanggan
    } = req.body;

    const proyek = await Proyek.findByPk(req.params.id);
    
    if (!proyek) {
      return res.status(404).json({ message: 'Proyek not found' });
    }

    proyek.nama = nama || proyek.nama;
    proyek.deskripsi = deskripsi || proyek.deskripsi;
    proyek.kategori = kategori || proyek.kategori;
    proyek.deadline = deadline || proyek.deadline;
    proyek.status = status || proyek.status;
    if (adminId) proyek.adminId = adminId;
    proyek.namaPelanggan = namaPelanggan || proyek.namaPelanggan;
    proyek.emailPelanggan = emailPelanggan || proyek.emailPelanggan;
    proyek.teleponPelanggan = teleponPelanggan || proyek.teleponPelanggan;
    proyek.institusiPelanggan = institusiPelanggan || proyek.institusiPelanggan;

    await proyek.save();
    
    const updatedProyek = await Proyek.findByPk(proyek.id, {
      include: [
        { model: Tugas },
        { model: Pertemuan },
        { model: Pembayaran }
      ]
    });
    
    res.json(updatedProyek);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update proyek status
router.patch('/:id/status', verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    const proyek = await Proyek.findByPk(req.params.id);
    
    if (!proyek) {
      return res.status(404).json({ message: 'Proyek not found' });
    }

    proyek.status = status;
    await proyek.save();
    
    res.json(proyek);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete proyek
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const proyek = await Proyek.findByPk(req.params.id);
    if (!proyek) {
      return res.status(404).json({ message: 'Proyek not found' });
    }

    // Delete associated records
    await Tugas.destroy({ where: { proyekId: req.params.id } });
    await Pertemuan.destroy({ where: { proyekId: req.params.id } });
    await Pembayaran.destroy({ where: { proyekId: req.params.id } });
    
    await proyek.destroy();
    res.json({ message: 'Proyek and all associated data deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get proyek statistics
router.get('/:id/stats', verifyToken, async (req, res) => {
  try {
    const proyek = await Proyek.findByPk(req.params.id, {
      include: [
        { model: Tugas },
        { model: Pertemuan },
        { model: Pembayaran }
      ]
    });
    
    if (!proyek) {
      return res.status(404).json({ message: 'Proyek not found' });
    }

    const stats = {
      totalTugas: proyek.Tugas.length,
      tugasSelesai: proyek.Tugas.filter(t => t.status === 'selesai').length,
      totalPertemuan: proyek.Pertemuan.length,
      pertemuanSelesai: proyek.Pertemuan.filter(p => p.status === 'selesai').length,
      totalPembayaran: proyek.Pembayaran.reduce((acc, cur) => acc + cur.jumlah, 0),
      statusPembayaran: proyek.Pembayaran.map(p => ({
        jumlah: p.jumlah,
        status: p.status,
        tanggal: p.tanggalPembayaran
      }))
    };

    res.json(stats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;