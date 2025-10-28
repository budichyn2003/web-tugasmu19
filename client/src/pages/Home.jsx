import dayjs from 'dayjs'
import 'dayjs/locale/id'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

dayjs.locale('id')

const ServiceCard = ({ title, description, icon: Icon }) => (
  <div className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition duration-300">
    <div className="h-12 w-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
      <Icon className="h-6 w-6 text-white" />
    </div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
)

export default function Home() {
  const [currentTime, setCurrentTime] = useState(dayjs())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(dayjs())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="text-center py-20 lg:py-32">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600">
          Solusi untuk semua permasalahan tugasmu.
        </h1>
        <p className="text-xl sm:text-2xl text-gray-400 mb-8 font-mono">
          {currentTime.format('dddd, D MMMM YYYY HH:mm:ss')}
        </p>
        <Link
          to="/pemesanan"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl text-lg inline-block transition duration-300 shadow-lg hover:shadow-xl"
        >
          Mulai Sekarang
        </Link>
      </div>

      {/* Featured Services */}
      <div className="py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Layanan Unggulan</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* SMA */}
          <div className="bg-gray-800 rounded-xl p-8 hover:bg-gray-700 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">SMA</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                <span>Jurusan IPA</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                <span>Membuat Buku Pohon</span>
              </div>
            </div>
          </div>

          {/* Perguruan Tinggi - Teknik */}
          <div className="bg-gray-800 rounded-xl p-8 hover:bg-gray-700 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">Fakultas Teknik</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                <span>Membuat Website</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                <span>Aplikasi Mobile</span>
              </div>
            </div>
          </div>

          {/* Perguruan Tinggi - PGSD */}
          <div className="bg-gray-800 rounded-xl p-8 hover:bg-gray-700 transition duration-300">
            <h3 className="text-2xl font-bold mb-4">Fakultas PGSD</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                <span>Membuat Makalah</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                <span>Artikel Ilmiah</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link
            to="/layanan"
            className="bg-gray-800 rounded-xl p-8 text-center hover:bg-gray-700 transition duration-300"
          >
            <h3 className="text-2xl font-bold mb-4">Layanan</h3>
            <p className="text-gray-400">Lihat semua layanan yang kami sediakan</p>
          </Link>

          <Link
            to="/pricelist"
            className="bg-gray-800 rounded-xl p-8 text-center hover:bg-gray-700 transition duration-300"
          >
            <h3 className="text-2xl font-bold mb-4">Pricelist</h3>
            <p className="text-gray-400">Daftar harga layanan kami</p>
          </Link>

          <Link
            to="/pembayaran"
            className="bg-gray-800 rounded-xl p-8 text-center hover:bg-gray-700 transition duration-300"
          >
            <h3 className="text-2xl font-bold mb-4">Pembayaran</h3>
            <p className="text-gray-400">Metode pembayaran yang tersedia</p>
          </Link>
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 text-center">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12">
          <h2 className="text-3xl font-bold mb-6">Siap untuk memulai?</h2>
          <p className="text-xl mb-8 text-gray-200">
            Kami siap membantu menyelesaikan tugas-tugas Anda
          </p>
          <Link
            to="/pemesanan"
            className="bg-white text-blue-600 font-bold py-4 px-8 rounded-xl text-lg inline-block hover:bg-gray-100 transition duration-300"
          >
            Pesan Sekarang
          </Link>
        </div>
      </div>
    </div>
  )
}