import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql'
  }
);

async function createAdmin() {
  try {
    // Test koneksi database
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');

    // Sync model Admin
    await Admin.sync({ force: true }); // Ini akan menghapus tabel yang ada dan membuat yang baru
    console.log('Admin table has been synchronized.');

    // Buat admin
    const admin = await Admin.create({
      email: 'tugasmu19@gmail.com',
      password: 'tugasmu19!',
      name: 'Admin Tugasmu19'
    });

    console.log('Admin created successfully:', {
      id: admin.id,
      email: admin.email,
      name: admin.name
    });

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

createAdmin();