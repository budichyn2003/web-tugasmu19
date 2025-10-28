import { useState } from 'react'
import { Tab } from '@headlessui/react'
import { CalendarIcon, BookOpenIcon, ComputerDesktopIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'

const PertemuanForm = () => {
  const [formData, setFormData] = useState({
    nama: '',
    prodi: '',
    topik: '',
    jenis: 'online',
    durasi: '1-2',
    whatsapp: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: Implement form submission
    console.log(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Nama Lengkap</label>
            <input
              type="text"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              placeholder="Masukkan nama lengkap"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Asal Prodi</label>
            <input
              type="text"
              value={formData.prodi}
              onChange={(e) => setFormData({ ...formData, prodi: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              placeholder="Contoh: Teknik Informatika"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Topik yang Dibahas</label>
            <textarea
              value={formData.topik}
              onChange={(e) => setFormData({ ...formData, topik: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              placeholder="Jelaskan topik yang ingin dibahas"
              rows={4}
              required
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Jenis Pertemuan</label>
            <div className="grid grid-cols-2 gap-4">
              {['online', 'offline'].map((type) => (
                <label
                  key={type}
                  className={clsx(
                    'flex items-center justify-center p-4 rounded-lg cursor-pointer transition duration-150',
                    formData.jenis === type ? 'bg-blue-600' : 'bg-gray-800 hover:bg-gray-700'
                  )}
                >
                  <input
                    type="radio"
                    name="jenis"
                    value={type}
                    checked={formData.jenis === type}
                    onChange={(e) => setFormData({ ...formData, jenis: e.target.value })}
                    className="sr-only"
                  />
                  <span className="capitalize">{type}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Durasi</label>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '1-2', label: '1-2 jam (Rp 50.000)' },
                { value: '2-5', label: '2-5 jam (Rp 100.000)' }
              ].map((duration) => (
                <label
                  key={duration.value}
                  className={clsx(
                    'flex items-center justify-center p-4 rounded-lg cursor-pointer transition duration-150 text-center',
                    formData.durasi === duration.value ? 'bg-blue-600' : 'bg-gray-800 hover:bg-gray-700'
                  )}
                >
                  <input
                    type="radio"
                    name="durasi"
                    value={duration.value}
                    checked={formData.durasi === duration.value}
                    onChange={(e) => setFormData({ ...formData, durasi: e.target.value })}
                    className="sr-only"
                  />
                  <span>{duration.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Nomor WhatsApp</label>
            <input
              type="tel"
              value={formData.whatsapp}
              onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              placeholder="Contoh: 08123456789"
              required
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-150"
        >
          Kirim Permintaan
        </button>
      </div>
    </form>
  )
}

const TugasForm = () => {
  const [formData, setFormData] = useState({
    tingkatan: '',
    sekolah: '',
    fakultas: '',
    prodi: '',
    nama: '',
    tipe: '',
    deskripsi: '',
    deadline: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: Implement form submission
    console.log(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Tingkatan</label>
            <select
              value={formData.tingkatan}
              onChange={(e) => setFormData({ ...formData, tingkatan: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              required
            >
              <option value="">Pilih Tingkatan</option>
              <option value="sma">SMA</option>
              <option value="kuliah">Perguruan Tinggi</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              {formData.tingkatan === 'sma' ? 'Nama Sekolah' : 'Nama Universitas'}
            </label>
            <input
              type="text"
              value={formData.sekolah}
              onChange={(e) => setFormData({ ...formData, sekolah: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              required
            />
          </div>

          {formData.tingkatan === 'kuliah' && (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">Fakultas</label>
                <input
                  type="text"
                  value={formData.fakultas}
                  onChange={(e) => setFormData({ ...formData, fakultas: e.target.value })}
                  className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Program Studi</label>
                <input
                  type="text"
                  value={formData.prodi}
                  onChange={(e) => setFormData({ ...formData, prodi: e.target.value })}
                  className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
                  required
                />
              </div>
            </>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Nama Lengkap</label>
            <input
              type="text"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tipe Tugas</label>
            <select
              value={formData.tipe}
              onChange={(e) => setFormData({ ...formData, tipe: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              required
            >
              <option value="">Pilih Tipe Tugas</option>
              <option value="surat">Surat Menyurat</option>
              <option value="desain">Desain</option>
              <option value="teknologi">Teknologi</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Deskripsi Tugas</label>
            <textarea
              value={formData.deskripsi}
              onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              rows={4}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Deadline</label>
            <input
              type="datetime-local"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              required
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-150"
        >
          Kirim Permintaan
        </button>
      </div>
    </form>
  )
}

const ProyekForm = () => {
  const [formData, setFormData] = useState({
    nama: '',
    jenis: '',
    teknologi: '',
    estimasi: '',
    budget: '',
    deskripsi: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: Implement form submission
    console.log(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Nama Lengkap</label>
            <input
              type="text"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Jenis Proyek</label>
            <select
              value={formData.jenis}
              onChange={(e) => setFormData({ ...formData, jenis: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              required
            >
              <option value="">Pilih Jenis Proyek</option>
              <option value="website">Website</option>
              <option value="mobile">Aplikasi Mobile</option>
              <option value="desktop">Aplikasi Desktop</option>
              <option value="iot">IoT</option>
              <option value="ai">AI/ML</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Teknologi yang Digunakan</label>
            <input
              type="text"
              value={formData.teknologi}
              onChange={(e) => setFormData({ ...formData, teknologi: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              placeholder="Contoh: React, Node.js, MySQL"
              required
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Estimasi Waktu (dalam hari)</label>
            <input
              type="number"
              value={formData.estimasi}
              onChange={(e) => setFormData({ ...formData, estimasi: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              min="1"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Budget (dalam Rupiah)</label>
            <input
              type="number"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              min="0"
              step="100000"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Deskripsi Proyek</label>
            <textarea
              value={formData.deskripsi}
              onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
              className="w-full bg-gray-800 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 transition duration-150"
              rows={4}
              required
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-150"
        >
          Kirim Permintaan
        </button>
      </div>
    </form>
  )
}

const tabs = [
  { name: 'Pertemuan', icon: CalendarIcon },
  { name: 'Tugas', icon: BookOpenIcon },
  { name: 'Projek', icon: ComputerDesktopIcon },
]

export default function Pemesanan() {
  const [selectedTab, setSelectedTab] = useState(0)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Form Pemesanan
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-300">
          Silakan pilih jenis layanan yang Anda butuhkan
        </p>
      </div>

      <div className="bg-gray-800 rounded-2xl p-8">
        <Tab.Group selectedIndex={selectedTab} onChange={setSelectedTab}>
          <Tab.List className="flex space-x-4 p-1 bg-gray-900 rounded-xl mb-8">
            {tabs.map((tab) => (
              <Tab
                key={tab.name}
                className={({ selected }) =>
                  clsx(
                    'w-full py-3 px-4 rounded-lg text-sm font-medium leading-5 flex items-center justify-center space-x-2',
                    'focus:outline-none transition duration-150',
                    selected
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  )
                }
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.name}</span>
              </Tab>
            ))}
          </Tab.List>
          <Tab.Panels>
            <Tab.Panel>
              <PertemuanForm />
            </Tab.Panel>
            <Tab.Panel>
              <TugasForm />
            </Tab.Panel>
            <Tab.Panel>
              <ProyekForm />
            </Tab.Panel>
          </Tab.Panels>
        </Tab.Group>
      </div>
    </div>
  )
}