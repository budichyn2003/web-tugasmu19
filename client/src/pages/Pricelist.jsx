import { useState } from 'react'
import { Dialog } from '@headlessui/react'
import { DocumentTextIcon, PencilSquareIcon, ComputerDesktopIcon, PresentationChartBarIcon, PhotoIcon } from '@heroicons/react/24/outline'

const categories = [
  {
    title: 'Surat Menyurat',
    icon: DocumentTextIcon,
    items: [
      { name: 'Surat Formal', price: '50K' },
      { name: 'Surat Resmi', price: '75K' },
      { name: 'Surat Dinas', price: '100K' }
    ]
  },
  {
    title: 'Makalah & KTI',
    icon: PencilSquareIcon,
    items: [
      { name: 'Makalah', price: '150K' },
      { name: 'KTI', price: '500K' },
      { name: 'Proposal', price: '300K' },
      { name: 'Laporan Praktikum', price: '200K' },
      { name: 'Artikel Ilmiah', price: '400K' }
    ]
  },
  {
    title: 'Teknologi',
    icon: ComputerDesktopIcon,
    items: [
      { name: 'Website', price: '1000K' },
      { name: 'Aplikasi Android', price: '2000K' },
      { name: 'Data Engineer', price: '1500K' },
      { name: 'IoT Project', price: '2500K' },
      { name: 'Chatbot', price: '800K' }
    ]
  },
  {
    title: 'Presentasi',
    icon: PresentationChartBarIcon,
    items: [
      { name: 'PowerPoint Basic', price: '100K' },
      { name: 'PowerPoint Premium', price: '250K' },
      { name: 'PowerPoint Animasi', price: '500K' }
    ]
  },
  {
    title: 'Desain',
    icon: PhotoIcon,
    items: [
      { name: 'Poster', price: '150K' },
      { name: 'Banner', price: '200K' },
      { name: 'Logo', price: '300K' },
      { name: 'Feed Instagram', price: '100K' }
    ]
  }
]

export default function Pricelist() {
  const [selectedCategory, setSelectedCategory] = useState(null)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Daftar Harga
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-300">
          Pilih kategori layanan yang Anda butuhkan. Harga bisa disesuaikan dengan kompleksitas tugas.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <div
            key={category.title}
            className="relative group"
            onClick={() => setSelectedCategory(category)}
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl blur opacity-50 group-hover:opacity-75 transition duration-300"></div>
            <div className="relative flex flex-col h-full bg-gray-800 px-6 py-8 rounded-xl hover:bg-gray-800/50 transition duration-300 cursor-pointer">
              <category.icon className="h-8 w-8 text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
              <p className="text-gray-400 text-sm mb-4">
                {category.items.length} jenis layanan tersedia
              </p>
              <span className="text-blue-400 text-sm mt-auto">
                Klik untuk detail →
              </span>
            </div>
          </div>
        ))}
      </div>

      <Dialog
        as="div"
        className="relative z-50"
        open={selectedCategory !== null}
        onClose={() => setSelectedCategory(null)}
      >
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="w-full max-w-md rounded-2xl bg-gray-800 p-6 shadow-xl">
            <Dialog.Title className="text-lg font-semibold leading-6 mb-4 flex items-center gap-2">
              {selectedCategory && (
                <>
                  <selectedCategory.icon className="h-6 w-6 text-blue-500" />
                  <span>{selectedCategory?.title}</span>
                </>
              )}
            </Dialog.Title>
            <div className="mt-4">
              {selectedCategory?.items.map((item) => (
                <div
                  key={item.name}
                  className="flex justify-between items-center py-3 border-b border-gray-700 last:border-0"
                >
                  <span className="text-gray-300">{item.name}</span>
                  <span className="text-blue-400 font-semibold">{item.price}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition duration-300"
                onClick={() => setSelectedCategory(null)}
              >
                Tutup
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  )
}