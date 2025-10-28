import { BookOpenIcon, BeakerIcon, AcademicCapIcon, ComputerDesktopIcon } from '@heroicons/react/24/outline'

const features = [
  {
    name: 'Sekolah Menengah Atas (SMA)',
    description: 'Solusi terbaik untuk tugas-tugas SMA Anda',
    icon: AcademicCapIcon,
    categories: [
      {
        name: 'IPA',
        tasks: [
          'Membuat Buku Pohon',
          'Praktikum Biologi',
          'Laporan Kimia',
          'Tugas Fisika',
          'Project Matematika'
        ]
      },
      {
        name: 'IPS',
        tasks: [
          'Makalah Sejarah',
          'Analisis Ekonomi',
          'Laporan Sosiologi',
          'Tugas Geografi'
        ]
      }
    ]
  },
  {
    name: 'Perguruan Tinggi',
    description: 'Layanan khusus untuk mahasiswa',
    icon: BookOpenIcon,
    categories: [
      {
        name: 'Fakultas Teknik',
        tasks: [
          'Pembuatan Website',
          'Aplikasi Mobile',
          'Sistem IoT',
          'Database Management',
          'Machine Learning'
        ]
      },
      {
        name: 'Fakultas PGSD',
        tasks: [
          'Makalah Pendidikan',
          'RPP & Silabus',
          'Media Pembelajaran',
          'Penelitian Pendidikan'
        ]
      },
      {
        name: 'Fakultas Lainnya',
        tasks: [
          'Skripsi & Thesis',
          'Artikel Ilmiah',
          'Proposal Penelitian',
          'Presentasi'
        ]
      }
    ]
  }
]

function ServiceCard({ category, isLast }) {
  return (
    <div className={`relative ${!isLast ? 'pb-12' : ''}`}>
      {!isLast && (
        <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-700" aria-hidden="true" />
      )}
      <div className="relative flex space-x-3">
        <div>
          <span className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center ring-8 ring-gray-900">
            <BeakerIcon className="h-4 w-4 text-white" aria-hidden="true" />
          </span>
        </div>
        <div className="flex min-w-0 flex-1 justify-between space-x-4">
          <div>
            <h3 className="text-lg font-medium text-white">{category.name}</h3>
            <ul className="mt-3 space-y-2">
              {category.tasks.map((task, index) => (
                <li key={index} className="text-sm text-gray-400 flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mr-2"></span>
                  {task}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Layanan() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Layanan Kami
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-300">
          Solusi lengkap untuk kebutuhan akademik Anda, dari tingkat SMA hingga Perguruan Tinggi
        </p>
      </div>

      <div className="mt-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.name} className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl blur opacity-25"></div>
              <div className="relative bg-gray-800 rounded-xl p-8">
                <div className="flex items-center mb-8">
                  <div className="flex-shrink-0">
                    <feature.icon className="h-8 w-8 text-blue-500" />
                  </div>
                  <div className="ml-4">
                    <h2 className="text-2xl font-semibold">{feature.name}</h2>
                    <p className="mt-1 text-gray-400">{feature.description}</p>
                  </div>
                </div>
                
                <div className="space-y-8">
                  {feature.categories.map((category, idx) => (
                    <ServiceCard
                      key={category.name}
                      category={category}
                      isLast={idx === feature.categories.length - 1}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-24">
        <div className="relative isolate overflow-hidden bg-gray-800 rounded-3xl px-6 py-24 text-center shadow-2xl sm:px-16">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.blue.100),theme(colors.blue.900))] opacity-10"></div>
          <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-gray-800 shadow-xl shadow-blue-600/10 ring-1 ring-white/10"></div>
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Butuh bantuan dengan tugas Anda?
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Tim ahli kami siap membantu menyelesaikan tugas akademik Anda dengan kualitas terbaik
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/pemesanan"
                className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Mulai Sekarang
              </a>
              <a href="/pricelist" className="text-sm font-semibold leading-6 text-white">
                Lihat Harga <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}