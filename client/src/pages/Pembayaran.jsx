import { useState } from 'react'
import { CurrencyDollarIcon, ClipboardIcon, CheckIcon } from '@heroicons/react/24/outline'

const payments = {
  eWallet: [
    { 
      name: 'Gopay',
      number: '085769042975',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Gopay_logo.svg/2560px-Gopay_logo.svg.png'
    },
    { 
      name: 'Ovo',
      number: '085769042975',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/Logo_ovo_purple.svg/2560px-Logo_ovo_purple.svg.png'
    },
    { 
      name: 'Shopeepay',
      number: '085769042975',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Shopee.svg/2560px-Shopee.svg.png'
    },
    { 
      name: 'LinkAja',
      number: '085769042975',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/LinkAja.svg/2560px-LinkAja.svg.png'
    },
    { 
      name: 'Doku',
      number: '1798042975',
      logo: 'https://www.doku.com/img/doku-logo.svg'
    }
  ],
  bank: [
    { 
      name: 'Seabank',
      number: '901165371043',
      logo: 'https://seeklogo.com/images/S/seabank-logo-B021D8C502-seeklogo.com.png'
    },
    { 
      name: 'Allobank',
      number: '083151195556',
      logo: 'https://www.allo.co.id/images/allo-logo.png'
    },
    { 
      name: 'Bank Jago',
      number: '505429142681',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Bank_Jago_logo.svg/2560px-Bank_Jago_logo.svg.png'
    },
    { 
      name: 'BSI',
      number: '7328126097',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Bank_Syariah_Indonesia.svg/2560px-Bank_Syariah_Indonesia.svg.png'
    },
    { 
      name: 'BCA Blue',
      number: '005203510496',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bank_Central_Asia.svg/2560px-Bank_Central_Asia.svg.png'
    },
    { 
      name: 'Neobank',
      number: '5859459299168392',
      logo: 'https://www.neo.id/images/neo-logo.png'
    }
  ]
}

function PaymentCard({ payment, onCopy }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(payment.number)
    setCopied(true)
    onCopy(payment.name)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
      <div className="relative bg-gray-800 p-6 rounded-lg hover:bg-gray-800/50 transition duration-300">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-white rounded-lg p-2">
              {/* Placeholder for logo */}
              <CurrencyDollarIcon className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-lg">{payment.name}</h3>
          </div>
          <button
            onClick={handleCopy}
            className="text-gray-400 hover:text-white transition-colors"
            title="Salin nomor"
          >
            {copied ? (
              <CheckIcon className="h-5 w-5 text-green-500" />
            ) : (
              <ClipboardIcon className="h-5 w-5" />
            )}
          </button>
        </div>
        <p className="font-mono text-lg text-gray-300">{payment.number}</p>
      </div>
    </div>
  )
}

export default function Pembayaran() {
  const [activeTab, setActiveTab] = useState('eWallet')
  const [copiedMessage, setCopiedMessage] = useState('')

  const handleCopy = (paymentName) => {
    setCopiedMessage(`Nomor ${paymentName} berhasil disalin!`)
    setTimeout(() => setCopiedMessage(''), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Yey, Saatnya payment di Tugasmu19 🥳
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-300">
          Silahkan dipilih ya kak metode pembayaran yang tersedia
        </p>
      </div>

      {/* Payment Tabs */}
      <div className="flex justify-center space-x-4 mb-12">
        {['eWallet', 'Bank'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-xl text-sm font-semibold transition duration-300 ${
              activeTab === tab
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Notification */}
      {copiedMessage && (
        <div className="fixed top-24 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg transition-all duration-300">
          {copiedMessage}
        </div>
      )}

      {/* Payment Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {payments[activeTab.toLowerCase()].map((payment) => (
          <PaymentCard key={payment.name} payment={payment} onCopy={handleCopy} />
        ))}
      </div>

      {/* Account Name */}
      <div className="mt-16 text-center">
        <div className="inline-block bg-gray-800 rounded-xl px-8 py-6">
          <p className="text-gray-400">
            Semua pembayaran atas nama:{' '}
            <span className="font-semibold text-white">Budi Cahyono</span>
          </p>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-16">
        <div className="bg-gray-800 rounded-xl p-8">
          <h3 className="text-xl font-semibold mb-4">Panduan Pembayaran</h3>
          <ol className="space-y-4 text-gray-300">
            <li className="flex items-start">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                1
              </span>
              <span className="ml-3">Pilih metode pembayaran yang tersedia</span>
            </li>
            <li className="flex items-start">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                2
              </span>
              <span className="ml-3">Salin nomor tujuan dengan mengklik ikon salin</span>
            </li>
            <li className="flex items-start">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                3
              </span>
              <span className="ml-3">Lakukan pembayaran sesuai nominal yang telah disepakati</span>
            </li>
            <li className="flex items-start">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                4
              </span>
              <span className="ml-3">Konfirmasi pembayaran melalui WhatsApp admin</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}