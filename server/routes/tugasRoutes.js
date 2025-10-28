import express from 'express';
import { verifyToken, isAdmin } from '../middleware/auth.js';
import Tugas from '../models/Tugas.js';

const router = express.Router();

// Get all tugas
router.get('/', verifyToken, async (req, res) => {
  try {
    const tugas = await Tugas.findAll({
      order: [['deadline', 'ASC']]
    });
    res.json(tugas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get tugas by ID
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const tugas = await Tugas.findByPk(req.params.id);
    if (!tugas) {
      return res.status(404).json({ message: 'Tugas not found' });
    }
    res.json(tugas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get tugas by proyek ID
router.get('/proyek/:proyekId', verifyToken, async (req, res) => {
  try {
    const tugas = await Tugas.findAll({
      where: { proyekId: req.params.proyekId },
      order: [['deadline', 'ASC']]
    });
    res.json(tugas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new tugas
router.post('/', verifyToken, async (req, res) => {
  try {
    const {
      proyekId,
      judul,
      deskripsi,
      deadline,
      prioritas,
      status,
      fileAttachment,
      adminId
    } = req.body;

    const tugas = await Tugas.create({
      proyekId,
      judul,
      deskripsi,
      deadline,
      prioritas,
      status,
      fileAttachment,
      adminId
    });

    res.status(201).json(tugas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update tugas
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const {
      judul,
      deskripsi,
      deadline,
      prioritas,
      status,
      fileAttachment,
      adminId
    } = req.body;

    const tugas = await Tugas.findByPk(req.params.id);
    
    if (!tugas) {
      return res.status(404).json({ message: 'Tugas not found' });
    }

    tugas.judul = judul || tugas.judul;
    tugas.deskripsi = deskripsi || tugas.deskripsi;
    tugas.deadline = deadline || tugas.deadline;
    tugas.prioritas = prioritas || tugas.prioritas;
    tugas.status = status || tugas.status;
    tugas.fileAttachment = fileAttachment || tugas.fileAttachment;
    if (adminId) tugas.adminId = adminId;

    await tugas.save();
    res.json(tugas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update tugas status
router.patch('/:id/status', verifyToken, async (req, res) => {
  try {
    const { status } = req.body;
    const tugas = await Tugas.findByPk(req.params.id);
    
    if (!tugas) {
      return res.status(404).json({ message: 'Tugas not found' });
    }

    tugas.status = status;
    await tugas.save();
    
    res.json(tugas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete tugas
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const tugas = await Tugas.findByPk(req.params.id);
    if (!tugas) {
      return res.status(404).json({ message: 'Tugas not found' });
    }

    await tugas.destroy();
    res.json({ message: 'Tugas deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;