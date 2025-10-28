import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Layanan = sequelize.define('Layanan', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  kategori: {
    type: DataTypes.ENUM('SMA', 'Perguruan Tinggi'),
    allowNull: false
  },
  subKategori: {
    type: DataTypes.STRING, // IPA, IPS, Fakultas Teknik, PGSD, dll
    allowNull: false
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false
  },
  deskripsi: {
    type: DataTypes.TEXT
  },
  icon: {
    type: DataTypes.STRING
  }
});

export default Layanan;