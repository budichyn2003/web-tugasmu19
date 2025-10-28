import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Pricelist = sequelize.define('Pricelist', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  kategori: {
    type: DataTypes.STRING,
    allowNull: false
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false
  },
  harga: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  deskripsi: {
    type: DataTypes.TEXT
  },
  estimasiWaktu: {
    type: DataTypes.STRING
  }
});

export default Pricelist;