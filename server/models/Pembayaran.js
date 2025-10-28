import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Pembayaran = sequelize.define('Pembayaran', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  jenis: {
    type: DataTypes.ENUM('e-wallet', 'bank'),
    allowNull: false
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false
  },
  nomor: {
    type: DataTypes.STRING,
    allowNull: false
  },
  pemilik: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Budi Cahyono'
  },
  logo: {
    type: DataTypes.STRING
  },
  aktif: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
});

export default Pembayaran;