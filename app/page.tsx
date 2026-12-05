'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Brand } from '@/components/ui/Brand'
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Briefcase,
  Check,
  ChevronDown,
  Coins,
  FileSpreadsheet,
  Layers,
  Lock,
  PieChart,
  Receipt,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  User,
  Wallet,
  Zap,
} from 'lucide-react'
import { JsonLd } from '@/components/seo/JsonLd'

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [billingCycle, setBillingCycle] = useState<'annual' | 'monthly'>('annual')
  const [previewScope, setPreviewScope] = useState<'business' | 'personal'>('business')

  const faqs = [
    {
      q: 'Apakah Cukupin™ gratis digunakan?',
      a: 'Ya, fitur inti pencatatan transaksi harian, mode offline PWA, 1 buku kas, dan ringkasan arus kas standar gratis selamanya (Rp 0). Jika membutuhkan Dual-Ledger UMKM + Pribadi penuh, rekening tanpa batas, dan ekspor laporan PDF/CSV rutin, kamu bisa upgrade ke Cukupin™ Pro (Rp 89.000/tahun) atau pakai opsi Pay-per-Export Rp 5.000/unduh.',
    },
    {
      q: 'Bagaimana pembagian fitur UMKM dan Pribadi di Cukupin™?',
      a: 'Cukupin™ dirancang khusus untuk pembukuan operasional UMKM (catat omzet kasir/QRIS/ojol, HPP bahan baku, gaji kru, sewa, dan margin laba) serta ruang terpisah untuk kas pribadi pemilik (Prive & tabungan keluarga) agar modal usaha tidak pernah tercampur.',
    },
    {
      q: 'Apakah Cukupin™ meminta akses ke rekening bank atau mutasi OTP?',
      a: 'Tidak sama sekali. Cukupin™ tidak meminta nomor rekening, PIN, atau kata sandi bank. Kamu mencatat arus kas masuk-keluar secara mandiri demi kedaulatan dan kerahasiaan data omzet usahamu.',
    },
    {
      q: 'Apakah bisa digunakan saat belanja di pasar atau lokasi tanpa sinyal?',
      a: 'Bisa. Cukupin™ adalah Progressive Web App (PWA) Offline-First yang bisa langsung dipasang di HP Android, iPhone, maupun komputer kasir. Semua catatan tetap tersimpan lokal saat sinyal hilang dan otomatis tersinkronisasi saat internet kembali.',
    },
    {
      q: 'Apakah laporan Cukupin™ bisa dipakai untuk pengajuan KUR atau pelaporan pajak?',
      a: 'Bisa. Kamu dapat mengunduh rekapitulasi buku kas bulanan ke format PDF siap cetak atau file CSV rapi dengan rincian metode pembayaran (Tunai, QRIS, E-Wallet, Transfer Bank) dan saldo berjalan.',
    },
    {
      q: 'Bagaimana keamanan data keuangan usaha saya?',
      a: 'Semua data transaksi dilindungi enkripsi cloud dengan Row-Level Security (RLS) dan dukungan kunci layar PIN 6-digit / Biometrik pada perangkat kasir. Data usaha tidak pernah dijual atau dipakai untuk iklan pihak ketiga.',
    },
  ]

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-green-soft selection:text-green">
      <JsonLd />

      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-line/60 bg-paper/85 backdrop-blur-md">
        <div className="flex w-full items-center justify-between px-6 py-3.5 md:px-12">
          <Brand />
          <nav className="hidden items-center gap-6 text-xs font-semibold text-muted md:flex" aria-label="Navigasi Utama">
            <a href="#masalah" className="hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded-md px-1">Masalah</a>
            <a href="#fitur" className="hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded-md px-1">Fitur Utama</a>
            <a href="#cara-kerja" className="hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded-md px-1">Cara Kerja</a>
            <a href="#perbandingan" className="hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded-md px-1">Perbandingan</a>
            <a href="#harga" className="hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded-md px-1">Paket Harga</a>
            <a href="#faq" className="hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded-md px-1">Tanya Jawab</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="text-xs font-bold text-muted hover:text-ink transition-colors px-2 py-1 focus-visible:ring-2 focus-visible:ring-green rounded-md">
              Masuk
            </Link>
            <Link
              href="/auth/login"
              className="flex items-center justify-center rounded-xl bg-ink px-4 py-2 text-xs font-bold !text-white shadow-sm transition-all hover:bg-ink/90 active:scale-95 focus-visible:ring-2 focus-visible:ring-green"
            >
              Mulai Sekarang
            </Link>
          </div>
        </div>
        <nav className="flex md:hidden items-center gap-4 overflow-x-auto border-t border-line/40 px-6 py-2 text-[11px] font-semibold text-muted whitespace-nowrap" aria-label="Navigasi Mobile">
          <a href="#masalah" className="hover:text-ink">Masalah</a>
          <a href="#fitur" className="hover:text-ink">Fitur Utama</a>
          <a href="#cara-kerja" className="hover:text-ink">Cara Kerja</a>
          <a href="#perbandingan" className="hover:text-ink">Perbandingan</a>
          <a href="#harga" className="hover:text-ink">Harga</a>
          <a href="#faq" className="hover:text-ink">FAQ</a>
        </nav>
      </header>

      {/* Hero Section with UMKM + Personal Positioning & Interactive Dual-Ledger Preview */}
      <section className="relative overflow-hidden px-6 pt-12 pb-16 md:pt-20 md:pb-24 text-center">
        <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-soft/60 blur-[100px] md:h-[540px] md:w-[540px]" />

        <div className="mx-auto max-w-4xl flex flex-col items-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-green/20 bg-green-soft px-3.5 py-1 text-[11px] font-bold tracking-widest text-green uppercase shadow-xs">
            <Store size={13} /> Buku Kas UMKM · Kas Pribadi Terpisah
          </span>

          <h1 className="font-display text-[2.25rem] font-bold leading-[1.08] tracking-tight text-ink sm:text-[3.15rem] md:text-[3.75rem] lg:text-[4.1rem]">
            Omzet aman terkendali.<br />
            <em className="text-green not-italic">Modal usaha tak tercampur pribadi.</em>
          </h1>

          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-muted">
            Buku kas digital tenang untuk pemilik kedai, warung, dan usaha mikro. Catat penjualan tunai/QRIS, kontrol HPP bahan baku, hingga pisahkan jatah gaji pemilik (<em>prive</em>) dalam satu aplikasi ringan.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 mt-7 mb-7 w-full sm:w-auto">
            <Link
              href="/auth/login?plan=free"
              className="group flex h-12 w-full sm:w-auto items-center justify-center gap-2.5 rounded-2xl bg-ink px-7 text-sm font-bold !text-white shadow-xl shadow-ink/15 transition-all hover:-translate-y-0.5 hover:bg-ink/90 active:translate-y-0 focus-visible:ring-2 focus-visible:ring-green"
            >
              Mulai Buku Kas Gratis
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <a
              href="#harga"
              className="group flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-2xl border border-line bg-card px-6 text-sm font-bold text-ink transition-all hover:bg-paper active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-green"
            >
              Lihat Paket Harga
              <ArrowDown size={14} className="text-muted transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </div>

          {/* Interactive Dual-Ledger Preview Widget */}
          <div className="w-full max-w-3xl rounded-[24px] border border-line bg-card p-5 sm:p-6 shadow-[0_18px_48px_rgba(30,50,73,0.08)] text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-line/60">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-green-soft text-green">
                  <Layers size={16} />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted">PRATINJAU DUAL-LEDGER</p>
                  <p className="text-xs font-bold text-ink">Satu akun, dua buku kas yang tidak saling mengotori</p>
                </div>
              </div>

              <div className="inline-flex rounded-xl border border-line bg-paper p-1 self-start sm:self-auto" role="group" aria-label="Pilih mode pratinjau">
                <button
                  type="button"
                  onClick={() => setPreviewScope('business')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    previewScope === 'business' ? 'bg-ink text-white shadow-xs' : 'text-muted hover:text-ink'
                  }`}
                >
                  <Store size={13} /> Usaha (UMKM)
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewScope('personal')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                    previewScope === 'personal' ? 'bg-ink text-white shadow-xs' : 'text-muted hover:text-ink'
                  }`}
                >
                  <User size={13} /> Pribadi / Prive
                </button>
              </div>
            </div>

            {previewScope === 'business' ? (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl border border-line bg-paper p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted">OMZET USAHA (BULAN INI)</span>
                  <strong className="mt-1.5 block font-numeric text-xl font-extrabold text-green tabular-nums">Rp 40.500.000</strong>
                  <span className="mt-1 block text-[11px] text-muted">Tunai · QRIS · GoFood</span>
                </div>
                <div className="rounded-2xl border border-line bg-paper p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted">HPP &amp; OPERASIONAL</span>
                  <strong className="mt-1.5 block font-numeric text-xl font-extrabold text-coral tabular-nums">Rp 26.800.000</strong>
                  <span className="mt-1 block text-[11px] text-muted">Bahan baku, gaji, sewa</span>
                </div>
                <div className="rounded-2xl border border-green/30 bg-green-soft/35 p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-green">LABA BERSIH USAHA</span>
                  <strong className="mt-1.5 block font-numeric text-xl font-extrabold text-ink tabular-nums">Rp 13.700.000</strong>
                  <span className="mt-1 block text-[11px] font-semibold text-green">Margin Sehat 33,8%</span>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl border border-line bg-paper p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted">GAJI PEMILIK (PRIVE)</span>
                  <strong className="mt-1.5 block font-numeric text-xl font-extrabold text-green tabular-nums">Rp 3.500.000</strong>
                  <span className="mt-1 block text-[11px] text-muted">Transfer rutin dari kas usaha</span>
                </div>
                <div className="rounded-2xl border border-line bg-paper p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted">PENGELUARAN RUMAH TANGGA</span>
                  <strong className="mt-1.5 block font-numeric text-xl font-extrabold text-coral tabular-nums">Rp 2.150.000</strong>
                  <span className="mt-1 block text-[11px] text-muted">50/30/20 terpantau terpisah</span>
                </div>
                <div className="rounded-2xl border border-blue/25 bg-blue-soft/35 p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue">BUDGET AMAN HARIAN</span>
                  <strong className="mt-1.5 block font-numeric text-xl font-extrabold text-ink tabular-nums">Rp 112.500/hr</strong>
                  <span className="mt-1 block text-[11px] font-semibold text-blue">Tanpa ganggu modal toko</span>
                </div>
              </div>
            )}
          </div>

          {/* AEO Extraction Block */}
          <blockquote className="mt-6 max-w-2xl rounded-2xl border border-green/25 bg-green-soft/40 px-5 py-4 text-left text-xs sm:text-sm leading-relaxed text-ink shadow-xs">
            <strong className="block text-[11px] uppercase tracking-wider text-green font-bold mb-1">
              Tentang Cukupin™
            </strong>
            Cukupin™ adalah aplikasi pembukuan kas harian untuk UMKM mikro dan pemilik usaha yang mengutamakan pemisahan kas bisnis dan kas pribadi secara bersih — ringan, bekerja luring (offline PWA), bebas iklan, dan tanpa perlu integrasi rekening bank.
          </blockquote>

          {/* Micro Social Proof & Security Badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck size={16} className="text-green shrink-0" /> Bebas Iklan Permanen
            </span>
            <span className="hidden sm:inline text-line">•</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Lock size={15} className="text-blue shrink-0" /> Tanpa Akses Rekening &amp; OTP
            </span>
            <span className="hidden sm:inline text-line">•</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Smartphone size={15} className="text-coral shrink-0" /> Siap Offline di Pasar &amp; Toko (PWA)
            </span>
          </div>
        </div>
      </section>

      {/* Problem Section (80% UMKM Pain Points + 20% Owner Personal Mix-up) */}
      <section id="masalah" className="border-t border-line/60 bg-paper px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[10px] font-bold tracking-widest text-slate uppercase">MASALAH NYATA PELAKU UMKM</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-ink">
              Ramai pembeli, tapi uang kas sering menguap tanpa jejak?
            </h2>
            <p className="mt-3 text-sm text-muted">
              Mayoritas usaha mikro tutup bukan karena tidak laku, melainkan karena arus kas harian gagal dipantau dan tercampur pengeluaran pribadi pemilik.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-[20px] border border-line bg-card p-6 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral-soft text-coral font-bold text-lg mb-4">
                1
              </div>
              <h3 className="font-display text-lg font-bold text-ink">Uang Toko &amp; Pribadi Tercampur</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Ambil uang laci kasir buat belanja dapur atau bayar ongkir pribadi tanpa dicatat sebagai <em>prive</em> — tahu-tahu modal restock bulan depan kurang.
              </p>
            </div>

            <div className="rounded-[20px] border border-line bg-card p-6 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral-soft text-coral font-bold text-lg mb-4">
                2
              </div>
              <h3 className="font-display text-lg font-bold text-ink">Software Akuntansi Terlalu Rumit</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Sistem akuntansi korporat memaksa paham jurnal debit-kredit, sedangkan aplikasi gratisan penuh iklan pop-up pinjol yang mengganggu saat melayani pembeli.
              </p>
            </div>

            <div className="rounded-[20px] border border-line bg-card p-6 shadow-xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral-soft text-coral font-bold text-lg mb-4">
                3
              </div>
              <h3 className="font-display text-lg font-bold text-ink">Susah Bikin Rekap untuk KUR &amp; Pajak</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Nota belanja pasar hilang, mutasi QRIS terpisah dari kas tunai, sehingga saat butuh bukti arus kas untuk pinjaman modal atau SPT, datanya tidak tersedia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section (The Bridge) */}
      <section className="border-t border-line/60 bg-white/[0.4] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-[28px] border border-line bg-ink p-8 md:p-14 text-white relative overflow-hidden">
            <div className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full border border-white/10" />
            <div className="relative z-10 max-w-xl">
              <p className="text-[10px] font-bold tracking-widest text-[#B9C6BD] uppercase">FILOSOFI QUIET LEDGER</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Fokus penuh jaga margin usaha.<br />
                <em className="text-mint not-italic">Sekaligus rapikan kas pribadi.</em>
              </h2>
              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#C0CBC4]">
                Cukupin™ mengikuti prinsip pembukuan kas tunggal standar SAK EMKM yang membumi. Catat omzet &amp; HPP secepat kilat di kasir, lalu sisihkan jatah pribadi pemilik lewat fitur Prive dalam 1 klik.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Link
                  href="/auth/login"
                  className="group inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-ink shadow-md transition-all hover:bg-[#F0F1EA] active:scale-95 focus-visible:ring-2 focus-visible:ring-green"
                >
                  Coba Sekarang <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section (Strictly 4 UMKM Cards + 1 Personal/Prive Card = 80:20) */}
      <section id="fitur" className="border-t border-line/60 bg-paper px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[10px] font-bold tracking-widest text-slate uppercase">FITUR UTAMA · UMKM &amp; PRIBADI</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-ink">
              Dirancang untuk ritme cepat warung, kedai &amp; toko
            </h2>
            <p className="mt-3 text-sm text-muted">
              Empat pilar utama untuk mengawal kesehatan operasional bisnis, ditambah ruang khusus menjaga disiplin keuangan pribadi pemilik.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* UMKM Feature 1 */}
            <div className="rounded-[22px] border border-line bg-card p-6 shadow-xs transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-soft text-green">
                  <Zap size={20} />
                </div>
                <span className="rounded-full bg-green-soft px-2.5 py-0.5 text-[10px] font-bold text-green uppercase">UMKM</span>
              </div>
              <h3 className="font-display text-lg font-bold text-ink">Catat Omzet &amp; HPP &lt;5 Detik (Offline)</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Ketik &ldquo;biji kopi&rdquo;, &ldquo;gas LPG&rdquo;, atau &ldquo;omzet kasir&rdquo;, kategori usaha otomatis terpilih. Tetap jalan lancar saat belanja di pasar tanpa sinyal, lalu sinkron otomatis saat online.
              </p>
            </div>

            {/* UMKM Feature 2 */}
            <div className="rounded-[22px] border border-line bg-card p-6 shadow-xs transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-soft text-blue">
                  <Wallet size={20} />
                </div>
                <span className="rounded-full bg-green-soft px-2.5 py-0.5 text-[10px] font-bold text-green uppercase">UMKM</span>
              </div>
              <h3 className="font-display text-lg font-bold text-ink">Rekonsiliasi Cash, QRIS &amp; E-Wallet</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Pisahkan pencatatan uang laci kasir (Tunai), settlement QRIS, GoFood/GrabFood, dan rekening bank usaha. Cek selisih kas tutup shift dengan grafik metode pembayaran.
              </p>
            </div>

            {/* UMKM Feature 3 */}
            <div className="rounded-[22px] border border-line bg-card p-6 shadow-xs transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral-soft text-coral">
                  <Receipt size={20} />
                </div>
                <span className="rounded-full bg-green-soft px-2.5 py-0.5 text-[10px] font-bold text-green uppercase">UMKM</span>
              </div>
              <h3 className="font-display text-lg font-bold text-ink">Kontrol Biaya Tetap &amp; Plafon Bahan Baku</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Jadwalkan sewa kios, gaji kru, token listrik, dan perpanjangan izin NIB otomatis. Pantau batas anggaran bahan baku agar margin laba usaha tetap aman sampai akhir bulan.
              </p>
            </div>

            {/* UMKM Feature 4 */}
            <div className="rounded-[22px] border border-line bg-card p-6 shadow-xs transition-all hover:shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-soft text-blue">
                  <FileSpreadsheet size={20} />
                </div>
                <span className="rounded-full bg-green-soft px-2.5 py-0.5 text-[10px] font-bold text-green uppercase">UMKM</span>
              </div>
              <h3 className="font-display text-lg font-bold text-ink">Laporan Pembukuan PDF &amp; CSV Siap KUR</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Ekspor laporan arus kas bulanan berstandar rapi dengan running total dan Rapor Kesehatan Bisnis (margin laba &amp; rasio HPP) untuk syarat pembiayaan maupun pajak UMKM.
              </p>
            </div>

            {/* Personal / Prive Feature (20% Allocation — Full Width Card) */}
            <div className="md:col-span-2 rounded-[22px] border border-blue/25 bg-card p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="max-w-lg">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-soft text-blue">
                    <Briefcase size={20} />
                  </div>
                  <span className="rounded-full bg-blue-soft px-2.5 py-0.5 text-[10px] font-bold text-blue uppercase">Kas Pribadi &amp; Prive</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
                  Pemisahan Prive Pemilik, Budget 50/30/20 &amp; Wishlist Anti-Impulsif
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Tarik gaji pemilik (<em>Prive</em>) dari buku kas usaha langsung ke buku kas pribadi tanpa merusak laporan laba rugi. Pantau anggaran rumah tangga, target tabungan, dan tahan pembelian alat konsumtif di satu tempat terpisah.
                </p>
              </div>
              <Link
                href="/auth/login"
                className="shrink-0 rounded-xl bg-ink px-4 py-2.5 text-xs font-bold !text-white hover:bg-ink/90 active:scale-95 transition-all"
              >
                Coba Dual-Ledger Sekarang
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="cara-kerja" className="border-t border-line/60 bg-white/[0.5] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[10px] font-bold tracking-widest text-slate uppercase">CARA KERJA</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-ink">
              Tiga langkah santai rapikan kas usaha dan pribadi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-start rounded-2xl border border-line bg-card p-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-bold text-white mb-4">
                1
              </span>
              <h3 className="font-display text-base font-bold text-ink">Catat Shift &amp; Belanja Bahan</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Input omzet harian (Tunai, QRIS, GoFood) dan nota belanja pasar dalam &lt;5 detik lewat ikon PWA di layar HP atau tablet kasir.
              </p>
            </div>

            <div className="flex flex-col items-start rounded-2xl border border-line bg-card p-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green text-xs font-bold text-white mb-4">
                2
              </span>
              <h3 className="font-display text-base font-bold text-ink">Pisahkan Prive ke Kas Pribadi</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Ambil jatah gaji pemilik lewat satu klik transfer Prive. Laba usaha tetap murni, kebutuhan rumah tangga tetap terkendali.
              </p>
            </div>

            <div className="flex flex-col items-start rounded-2xl border border-line bg-card p-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue text-xs font-bold text-white mb-4">
                3
              </span>
              <h3 className="font-display text-base font-bold text-ink">Unduh Rapor &amp; Siap Ekspansi</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Akhir bulan tinggal cek Margin Laba, sisihkan dana cadangan alat lewat Target Tabungan, dan unduh PDF/CSV kapan saja dibutuhkan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Comparison Table */}
      <section id="perbandingan" className="border-t border-line/60 bg-paper px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[10px] font-bold tracking-widest text-slate uppercase">PERBANDINGAN JUJUR</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-ink">
              Kenapa UMKM mikro memilih Cukupin™?
            </h2>
            <p className="mt-3 text-sm text-muted">
              Perbandingan transparan antara Cukupin™, software akuntansi korporat, dan catatan manual di Excel atau buku tulis.
            </p>
          </div>

          <p className="md:hidden text-center text-[10px] text-muted mb-2.5 italic">
            ← Geser tabel ke kanan untuk melihat perbandingan lengkap →
          </p>

          <div className="overflow-x-auto rounded-[20px] border border-line bg-card shadow-xs">
            <table className="w-full min-w-[560px] text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-line bg-paper/80">
                  <th scope="col" className="p-4 font-bold text-ink">Kriteria</th>
                  <th scope="col" className="p-4 font-bold text-green bg-green-soft/40">Cukupin™</th>
                  <th scope="col" className="p-4 font-bold text-muted">Software Akuntansi Besar</th>
                  <th scope="col" className="p-4 font-bold text-muted">Buku Kas Tulis / Excel</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                <tr>
                  <th scope="row" className="p-4 font-semibold text-ink text-left">Biaya &amp; Iklan</th>
                  <td className="p-4 text-green font-bold bg-green-soft/20">Freemium (Gratis / Pro Rp 89rb/thn) · 0 Iklan</td>
                  <td className="p-4 text-muted">Rp 150rb–300rb/bulan</td>
                  <td className="p-4 text-muted">Gratis (rawan rusak/hilang)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-ink text-left">Pemisahan Kas UMKM &amp; Pribadi</th>
                  <td className="p-4 text-green font-bold bg-green-soft/20">Dual-Ledger Terpisah + Transfer Prive</td>
                  <td className="p-4 text-muted">Harus buat 2 perusahaan terpisah</td>
                  <td className="p-4 text-muted">Sering tercampur di satu buku</td>
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-ink text-left">Kecepatan Catat di Kasir / Pasar</th>
                  <td className="p-4 text-green font-bold bg-green-soft/20">&lt; 5 Detik &amp; Jalan Offline (PWA)</td>
                  <td className="p-4 text-muted">Lambat (wajib sinyal &amp; banyak form)</td>
                  <td className="p-4 text-muted">Repot rekap ulang di akhir bulan</td>
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-ink text-left">Kerahasiaan Data Omzet</th>
                  <td className="p-4 text-green font-bold bg-green-soft/20">Tanpa Akses Bank &amp; Tanpa Jual Data</td>
                  <td className="p-4 text-muted">Terkoneksi pihak ketiga</td>
                  <td className="p-4 text-muted">Lokal saja (tanpa backup cloud)</td>
                </tr>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-ink text-left">Modul Inventaris Gudang SKU</th>
                  <td className="p-4 text-muted bg-green-soft/20">
                    Fokus Arus Kas &amp; HPP <span className="text-[10px] text-muted block font-normal">(Bukan aplikasi gudang ratusan SKU)</span>
                  </td>
                  <td className="p-4 text-green font-semibold">Lengkap (Kompleks)</td>
                  <td className="p-4 text-muted">Manual</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing Tiers Section (Freemium + Pro + Pay-per-Export) */}
      <section id="harga" className="border-t border-line/60 bg-[#FAFAF8] px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[10px] font-bold tracking-widest text-slate uppercase">PILIHAN PAKET TRANSPARAN</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-ink">
              Mulai gratis selamanya, upgrade saat usaha bertumbuh.
            </h2>
            <p className="mt-3 text-sm text-muted">
              Harga terjangkau untuk pelaku UMKM Indonesia. Tanpa iklan pop-up pinjol dan tanpa biaya tersembunyi.
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-green/25 bg-green-soft/50 px-3 py-1 text-[11px] font-semibold text-green">
              Akses Awal (Early Access): Seluruh fitur Pro &amp; Dual-Ledger gratis dicoba selama masa rintisan
            </p>

            {/* Annual / Monthly Billing Toggle */}
            <div className="mt-7 inline-flex items-center rounded-full border border-line bg-card p-1 shadow-xs" role="group" aria-label="Pilih periode penagihan">
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  billingCycle === 'annual'
                    ? 'bg-ink text-white shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <span>Tahunan</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  billingCycle === 'annual'
                    ? 'bg-green text-white'
                    : 'bg-green-soft text-green'
                }`}>
                  Hemat 38%
                </span>
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-ink text-white shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                Bulanan
              </button>
            </div>
          </div>

          {/* 3-Card Pricing Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Tier 1: Paket Free */}
            <div className="flex flex-col rounded-[24px] border border-line bg-card p-6 sm:p-7 shadow-xs">
              <div>
                <h3 className="font-display text-xl font-bold text-ink">Paket Free</h3>
                <p className="mt-1 text-xs text-muted">Untuk usaha rintisan &amp; pencatatan pribadi dasar</p>
              </div>

              <div className="mt-6 pb-6 border-b border-line/60">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-numeric text-3xl sm:text-4xl font-bold tracking-tight text-ink">Rp 0</span>
                  <span className="text-xs font-medium text-muted">/ selamanya</span>
                </div>
                <p className="mt-1.5 text-[11px] text-muted">Tanpa kartu kredit &amp; bebas iklan</p>
              </div>

              <ul className="mt-6 flex-1 space-y-3 text-xs text-ink">
                <li className="flex items-start gap-2.5">
                  <Check size={15} className="mt-0.5 shrink-0 text-green" />
                  <span>Pencatatan transaksi harian tanpa batas (&lt;5 detik)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={15} className="mt-0.5 shrink-0 text-green" />
                  <span>Mode Luring (Offline-First PWA di HP &amp; Laptop)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={15} className="mt-0.5 shrink-0 text-green" />
                  <span>Maksimal 2 metode/kantong kas (Tunai &amp; QRIS)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={15} className="mt-0.5 shrink-0 text-green" />
                  <span>5 kategori anggaran dinamis</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={15} className="mt-0.5 shrink-0 text-green" />
                  <span>Ringkasan arus kas bulanan standar</span>
                </li>
              </ul>

              <Link
                href="/auth/login?plan=free"
                className="mt-8 flex h-11 w-full items-center justify-center rounded-xl border border-line bg-paper text-xs font-bold text-ink transition-all hover:bg-line/40 active:scale-[0.98]"
              >
                Mulai Gratis
              </Link>
            </div>

            {/* Tier 2: Cukupin™ Pro (Anchor Tier) */}
            <div className="relative flex flex-col rounded-[24px] border-2 border-green bg-card p-6 sm:p-7 shadow-xl shadow-green/10">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="inline-flex items-center gap-1 rounded-full bg-green px-3.5 py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-sm">
                  <Sparkles size={11} /> Terbaik untuk UMKM
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-ink">Cukupin™ Pro</h3>
                <p className="mt-1 text-xs text-muted">Untuk kedai, toko online, freelancer &amp; UMKM aktif</p>
              </div>

              <div className="mt-6 pb-6 border-b border-line/60">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-numeric text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                    {billingCycle === 'annual' ? 'Rp 7.416' : 'Rp 12.000'}
                  </span>
                  <span className="text-xs font-medium text-muted">/ bulan</span>
                </div>
                <p className="mt-1.5 text-[11px] font-medium text-green">
                  {billingCycle === 'annual'
                    ? 'Ditagih Rp 89.000 / tahun (Hemat Rp 55.000)'
                    : 'Ditagih bulanan, fleksibel berhenti kapan saja'}
                </p>
              </div>

              <div className="mt-6 flex-1">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-green">
                  Semua fitur Paket Free, plus:
                </p>
                <ul className="space-y-3 text-xs text-ink">
                  <li className="flex items-start gap-2.5">
                    <Check size={15} className="mt-0.5 shrink-0 text-green" />
                    <span><strong>Dual-Ledger Terpisah:</strong> Buku Kas Usaha &amp; Kas Pribadi</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check size={15} className="mt-0.5 shrink-0 text-green" />
                    <span>Rekening, e-wallet &amp; kas laci <strong>tak terbatas</strong></span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check size={15} className="mt-0.5 shrink-0 text-green" />
                    <span>Ekspor pembukuan resmi <strong>PDF &amp; CSV</strong> tanpa batas</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check size={15} className="mt-0.5 shrink-0 text-green" />
                    <span>Rapor Kesehatan Bisnis (Margin Laba &amp; Rasio HPP)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check size={15} className="mt-0.5 shrink-0 text-green" />
                    <span>Target modal ekspansi &amp; wishlist aset Capex tak terbatas</span>
                  </li>
                </ul>
              </div>

              <Link
                href={`/auth/login?plan=${billingCycle === 'annual' ? 'pro-annual' : 'pro-monthly'}`}
                className="mt-8 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-ink text-xs font-bold !text-white shadow-md transition-all hover:bg-ink/90 active:scale-[0.98]"
              >
                <span>Pilih Cukupin™ Pro</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Tier 3: Pay-per-Export */}
            <div className="flex flex-col rounded-[24px] border border-line bg-card p-6 sm:p-7 shadow-xs">
              <div>
                <h3 className="font-display text-xl font-bold text-ink">Pay-per-Export</h3>
                <p className="mt-1 text-xs text-muted">Untuk cetak laporan resmi KUR atau pajak sesekali</p>
              </div>

              <div className="mt-6 pb-6 border-b border-line/60">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-numeric text-3xl sm:text-4xl font-bold tracking-tight text-ink">Rp 5.000</span>
                  <span className="text-xs font-medium text-muted">/ unduh</span>
                </div>
                <p className="mt-1.5 text-[11px] text-muted">Bayar hanya saat butuh, tanpa langganan</p>
              </div>

              <ul className="mt-6 flex-1 space-y-3 text-xs text-ink">
                <li className="flex items-start gap-2.5">
                  <Check size={15} className="mt-0.5 shrink-0 text-blue" />
                  <span>1x unduhan berkas laporan resmi (PDF atau CSV/Excel)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={15} className="mt-0.5 shrink-0 text-blue" />
                  <span>Format rapi siap untuk pengajuan KUR atau pelaporan SPT</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={15} className="mt-0.5 shrink-0 text-blue" />
                  <span>Berlaku fleksibel bagi seluruh pengguna Paket Free</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check size={15} className="mt-0.5 shrink-0 text-blue" />
                  <span>Tanpa komitmen perpanjangan otomatis</span>
                </li>
              </ul>

              <Link
                href="/auth/login?plan=pay-per-export"
                className="mt-8 flex h-11 w-full items-center justify-center rounded-xl border border-line bg-paper text-xs font-bold text-ink transition-all hover:bg-line/40 active:scale-[0.98]"
              >
                Gunakan Saat Butuh
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section id="faq" className="border-t border-line/60 bg-paper px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <p className="text-[10px] font-bold tracking-widest text-slate uppercase">PERTANYAAN UMUM</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-ink">
              Ada yang ingin kamu tanyakan?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Jawaban singkat dan jelas seputar pembukuan UMKM, pemisahan kas pribadi, dan paket Cukupin™.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {faqs.map((f, i) => (
              <div
                key={i}
                className="rounded-2xl border border-line bg-card overflow-hidden transition-colors shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between p-5 text-left text-xs sm:text-sm font-bold text-ink focus-visible:outline-none cursor-pointer"
                  aria-expanded={openFaq === i}
                >
                  <span>{f.q}</span>
                  <ChevronDown
                    size={16}
                    className={`text-muted transition-transform duration-200 ${openFaq === i ? 'rotate-180 text-green' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-xs sm:text-sm leading-relaxed text-muted border-t border-line/40 pt-3 animate-in fade-in duration-200">
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="border-t border-line/60 bg-paper px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-[28px] bg-ink p-8 sm:p-12 md:p-16 text-center text-white shadow-2xl">
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 shadow-[0_0_0_40px_rgba(255,255,255,0.02)]" />

            <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold tracking-widest text-mint uppercase">
                MULAI HARI INI
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                Usaha makin sehat saat omzet dan kas pribadi tidak lagi tercampur.
              </h2>
              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#C0CBC4] max-w-md">
                Catat penjualan dan belanja bahan pertamamu sekarang. Gratis dimulai, bebas iklan, dan bisa dipasang di ponsel kasir dalam hitungan detik.
              </p>
              <Link
                href="/auth/login?plan=free"
                className="mt-8 group inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-white px-8 text-sm font-bold text-ink shadow-lg transition-all hover:bg-[#F0F1EA] active:scale-95 focus-visible:ring-2 focus-visible:ring-green"
              >
                Mulai Buku Kas Gratis
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line/80 bg-[#FAFAF8] text-xs text-muted relative overflow-hidden">
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-green/30 to-transparent" />

        <div className="mx-auto max-w-6xl px-6 pt-14 pb-12 sm:pt-16 sm:pb-14 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-line/60">
            <div className="lg:col-span-5 flex flex-col items-start gap-4">
              <Brand />
              <p className="text-xs leading-relaxed text-muted max-w-sm">
                Buku kas digital tenang untuk operasional UMKM mikro dan keuangan pribadi pemilik. Tanpa akses rekening bank, siap offline (PWA), dan bebas iklan selamanya.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1 text-[11px] font-medium text-ink shadow-2xs">
                  <ShieldCheck size={13} className="text-green" /> 100% Mandiri &amp; Terenkripsi
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1 text-[11px] font-medium text-ink shadow-2xs">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  PWA Siap Offline
                </span>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-display text-xs font-bold text-ink uppercase tracking-wider mb-4">
                Navigasi
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a href="#masalah" className="text-muted hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded">
                    Masalah UMKM
                  </a>
                </li>
                <li>
                  <a href="#fitur" className="text-muted hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded">
                    Fitur Utama
                  </a>
                </li>
                <li>
                  <a href="#cara-kerja" className="text-muted hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded">
                    Cara Kerja
                  </a>
                </li>
                <li>
                  <a href="#perbandingan" className="text-muted hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded">
                    Perbandingan Jujur
                  </a>
                </li>
                <li>
                  <a href="#harga" className="text-muted hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded">
                    Pilihan Paket
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-muted hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded">
                    Tanya Jawab (FAQ)
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-display text-xs font-bold text-ink uppercase tracking-wider mb-4">
                Kapabilitas Utama
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-green" />
                  <span className="text-muted">Dual-Ledger UMKM &amp; Pribadi</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue" />
                  <span className="text-muted">Rekonsiliasi Cash, QRIS &amp; E-Wallet</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                  <span className="text-muted">Kontrol HPP &amp; Tagihan Tetap</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-green" />
                  <span className="text-muted">Ekspor Laporan PDF &amp; CSV</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate" />
                  <span className="text-muted">Cadangan Data JSON Lokal</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-display text-xs font-bold text-ink uppercase tracking-wider mb-4">
                Legal &amp; Privasi
              </h4>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <Link href="/legal/privacy" className="text-muted hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded">
                    Kebijakan Privasi
                  </Link>
                </li>
                <li>
                  <Link href="/legal/terms" className="text-muted hover:text-ink transition-colors focus-visible:ring-2 focus-visible:ring-green rounded">
                    Syarat &amp; Ketentuan
                  </Link>
                </li>
                <li>
                  <span className="text-muted">Tanpa Akses Bank</span>
                </li>
                <li className="pt-1">
                  <div className="rounded-xl border border-line bg-card p-3 shadow-2xs">
                    <p className="text-[10px] font-bold text-ink uppercase tracking-wider">Kontak &amp; Bantuan</p>
                    <a
                      href="https://github.com/rhaffle87/Cukupin/issues"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-green font-medium hover:underline block mt-0.5"
                    >
                      GitHub Support / Issues
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-muted">
            <p>&copy; {new Date().getFullYear()} Cukupin™. Hak Cipta Dilindungi.</p>
            <p className="text-center sm:text-left text-[11px]">
              Dibuat dengan cermat untuk pertumbuhan UMKM &amp; ketenangan finansial harian.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-muted hover:text-ink transition-colors cursor-pointer group"
              aria-label="Kembali ke bagian atas halaman"
            >
              <span>Kembali ke atas</span>
              <ArrowUp size={13} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
