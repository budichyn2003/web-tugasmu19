import Admin from './Admin.js';
import Layanan from './Layanan.js';
import Pricelist from './Pricelist.js';
import Pembayaran from './Pembayaran.js';
import Pertemuan from './Pertemuan.js';
import Tugas from './Tugas.js';
import Proyek from './Proyek.js';

// Relasi antar model bisa ditambahkan di sini jika diperlukan
// Contoh: Tugas.belongsTo(Admin, { as: 'assignedTo' });

const models = {
  Admin,
  Layanan,
  Pricelist,
  Pembayaran,
  Pertemuan,
  Tugas,
  Proyek
};

export default models;