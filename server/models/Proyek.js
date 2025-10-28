import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Proyek = sequelize.define('Proyek', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false
  },
  jenis: {
    type: DataTypes.ENUM('website', 'mobile', 'desktop', 'iot', 'ai'),
    allowNull: false
  },
  teknologi: {
    type: DataTypes.STRING,
    allowNull: false
  },
  estimasi: {
    type: DataTypes.INTEGER, // dalam hari
    allowNull: false
  },
  budget: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  deskripsi: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'in-progress', 'review', 'completed', 'cancelled'),
    defaultValue: 'pending'
  },
  tanggalMulai: {
    type: DataTypes.DATE
  },
  tanggalSelesai: {
    type: DataTypes.DATE
  },
  repository: {
    type: DataTypes.STRING
  }
});

export default Proyek;