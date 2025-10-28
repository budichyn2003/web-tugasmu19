import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Tugas = sequelize.define('Tugas', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  tingkatan: {
    type: DataTypes.ENUM('sma', 'kuliah'),
    allowNull: false
  },
  sekolah: {
    type: DataTypes.STRING,
    allowNull: false
  },
  fakultas: {
    type: DataTypes.STRING
  },
  prodi: {
    type: DataTypes.STRING
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false
  },
  tipe: {
    type: DataTypes.ENUM('surat', 'desain', 'teknologi'),
    allowNull: false
  },
  deskripsi: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  deadline: {
    type: DataTypes.DATE,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'process', 'completed', 'cancelled'),
    defaultValue: 'pending'
  },
  harga: {
    type: DataTypes.INTEGER
  },
  fileTugas: {
    type: DataTypes.STRING
  }
});

export default Tugas;