import bcrypt from 'bcryptjs';
import Admin from '../models/Admin.js';
import sequelize from '../config/database.js';

async function createSuperAdmin() {
  try {
    await sequelize.authenticate();
    
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    // Create super admin
    const superAdmin = await Admin.create({
      username: 'superadmin',
      password: hashedPassword,
      email: 'admin@tugasmu19.com',
      role: 'superadmin',
      namaLengkap: 'Super Admin',
      noTelp: '08123456789'
    });

    console.log('Super admin created successfully:', {
      id: superAdmin.id,
      username: superAdmin.username,
      email: superAdmin.email,
      role: superAdmin.role
    });

    process.exit(0);
  } catch (error) {
    console.error('Error creating super admin:', error);
    process.exit(1);
  }
}

createSuperAdmin();