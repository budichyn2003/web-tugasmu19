import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Pertemuan = sequelize.define('Pertemuan', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false
  },
  prodi: {
    type: DataTypes.STRING,
    allowNull: false
  },
  topik: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  jenis: {
    type: DataTypes.ENUM('online', 'offline'),
    allowNull: false
  },
  durasi: {
    type: DataTypes.ENUM('1-2', '2-5'),
    allowNull: false
  },
  whatsapp: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'approved', 'rejected', 'completed'),
    defaultValue: 'pending'
  },
  jadwalMulai: {
    type: DataTypes.DATE
  },
  googleCalendarEventId: {
    type: DataTypes.STRING
  }
});

export default Pertemuan;