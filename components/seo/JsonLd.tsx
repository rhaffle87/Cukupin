import React from 'react'
import { SITE_CONFIG } from '@/lib/constants/site'

export function JsonLd() {
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: `${SITE_CONFIG.url}/icon.png`,
      description: SITE_CONFIG.description,
      sameAs: [],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: SITE_CONFIG.name,
      alternateName: 'Cukupin™ Buku Kas UMKM & Pribadi',
      url: SITE_CONFIG.url,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All, Android, iOS, Windows, macOS, Linux',
      description: SITE_CONFIG.description,
      offers: [
        {
          '@type': 'Offer',
          name: 'Paket Free',
          price: '0',
          priceCurrency: 'IDR',
        },
        {
          '@type': 'Offer',
          name: 'Cukupin™ Pro Bulanan',
          price: '12000',
          priceCurrency: 'IDR',
        },
        {
          '@type': 'Offer',
          name: 'Cukupin™ Pro Tahunan',
          price: '89000',
          priceCurrency: 'IDR',
        },
        {
          '@type': 'Offer',
          name: 'Pay-per-Export',
          price: '5000',
          priceCurrency: 'IDR',
        },
      ],
      featureList: [
        'Dual-Ledger 80:20: Buku Kas Usaha UMKM & Kas Pribadi (Prive) terpisah',
        'Pencatatan omzet, HPP bahan baku, dan operasional offline-ready (PWA)',
        'Pemantauan pembayaran Kas Laci, QRIS, E-Wallet, dan Transfer Bank',
        'Tagihan tetap usaha otomatis (Sewa, Gaji Kru, Utilitas)',
        'Budget harian aman & kontrol plafon belanja bahan baku',
        'Rapor kesehatan finansial & ekspor pembukuan PDF/CSV standar SAK EMKM',
        'Backup & restore data terenkripsi JSON',
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Apakah Cukupin™ gratis digunakan?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Fitur inti pencatatan transaksi harian, mode offline PWA, dan 1 buku kas gratis selamanya (Rp 0). Untuk fitur Dual-Ledger UMKM + Pribadi, kantong kas tanpa batas, dan ekspor laporan PDF/CSV rutin, tersedia Cukupin™ Pro Rp 89.000/tahun (atau Rp 12.000/bulan) maupun opsi Pay-per-Export Rp 5.000 per unduhan.',
          },
        },
        {
          '@type': 'Question',
          name: 'Bagaimana pembagian mode UMKM dan Pribadi di Cukupin™?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cukupin™ memprioritaskan 80% alur pembukuan UMKM (omzet kasir/online, HPP bahan baku, gaji kru, sewa, dan margin laba) sambil menyediakan 20% ruang terpisah untuk kas pribadi pemilik (Prive) agar modal usaha tidak tercampur uang rumah tangga.',
          },
        },
        {
          '@type': 'Question',
          name: 'Apakah Cukupin™ meminta akses ke rekening bank saya?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Tidak sama sekali. Cukupin™ tidak meminta nomor rekening, PIN, atau kata sandi bank. Kamu mencatat arus kas secara mandiri demi keamanan dan kedaulatan data usaha.',
          },
        },
        {
          '@type': 'Question',
          name: 'Apakah bisa dipakai di pasar atau lokasi tanpa sinyal?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Bisa. Cukupin™ adalah Progressive Web App (PWA) Offline-First yang bisa langsung dipasang di Android, iPhone, maupun laptop. Transaksi tetap tersimpan secara lokal saat tanpa internet dan otomatis tersinkronisasi ketika online.',
          },
        },
        {
          '@type': 'Question',
          name: 'Bisakah saya mengekspor laporan pembukuan untuk pajak atau KUR?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Bisa. Kamu dapat mengunduh rekap arus kas bulanan lengkap ke format PDF siap cetak maupun CSV terproteksi untuk kebutuhan pelaporan SPT UMKM atau pengajuan modal usaha.',
          },
        },
      ],
    },
  ]

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
