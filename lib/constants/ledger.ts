import type { LedgerScope } from '@/lib/database.types'

export const BUSINESS_CATEGORIES = [
  'Omzet Kasir',
  'Penjualan Online',
  'Bahan Baku (HPP)',
  'Gaji Kru',
  'Sewa & Utilitas',
  'Operasional',
  'Prive Pemilik',
  'Lainnya',
] as const

export const BUSINESS_BUDGET_CATEGORIES = [
  'Bahan Baku (HPP)',
  'Gaji Kru',
  'Sewa & Utilitas',
  'Operasional',
  'Prive Pemilik',
  'Lainnya',
] as const

export const PERSONAL_CATEGORIES = [
  'Food',
  'Transport',
  'Bills',
  'Shopping',
  'Health',
  'Salary',
  'Freelance',
  'Other',
] as const

export const PERSONAL_BUDGET_CATEGORIES = [
  'Food',
  'Transport',
  'Bills',
  'Shopping',
  'Health',
  'Other',
] as const

export const SCOPE_META: Record<
  LedgerScope,
  {
    label: string
    shortLabel: string
    badge: string
    subtitle: string
  }
> = {
  business: {
    label: 'Usaha (UMKM)',
    shortLabel: 'UMKM',
    badge: '80% Fokus Usaha',
    subtitle: 'Pantau omzet, HPP bahan baku, operasional, dan margin laba bersih.',
  },
  personal: {
    label: 'Kas Pribadi',
    shortLabel: 'Pribadi',
    badge: '20% Kas Pribadi',
    subtitle: 'Kelola jatah prive pemilik, anggaran rumah tangga, dan tabungan pribadi.',
  },
}

export function getCategoriesForScope(scope: LedgerScope): string[] {
  return scope === 'business' ? [...BUSINESS_CATEGORIES] : [...PERSONAL_CATEGORIES]
}

export function getBudgetCategoriesForScope(scope: LedgerScope): string[] {
  return scope === 'business' ? [...BUSINESS_BUDGET_CATEGORIES] : [...PERSONAL_BUDGET_CATEGORIES]
}

export function predictCategoryByScope(text: string, scope: LedgerScope): string | null {
  const lower = text.toLowerCase()

  if (scope === 'business') {
    if (/omzet|kasir|penjualan tunai|penjualan harian|catering|coffee box|pos/i.test(lower)) {
      return 'Omzet Kasir'
    }
    if (/gofood|grabfood|shopeefood|tokopedia|shopee|online|ojol/i.test(lower)) {
      return 'Penjualan Online'
    }
    if (/biji kopi|susu|fresh milk|sirup|cup|kemasan|plastik|es batu|bahan baku|sayur|ayam|beras|gula|bumbu|tepung/i.test(lower)) {
      return 'Bahan Baku (HPP)'
    }
    if (/gaji|upah|barista|karyawan|kru|pegawai|bonus/i.test(lower)) {
      return 'Gaji Kru'
    }
    if (/sewa|kios|ruko|listrik|pln|pdam|air|wifi|internet/i.test(lower)) {
      return 'Sewa & Utilitas'
    }
    if (/gas|lpg|galon|bensin|parkir|ongkir|kebersihan|descaling|perawatan|sanitasi/i.test(lower)) {
      return 'Operasional'
    }
    if (/prive|pemilik|owner|tarik gaji/i.test(lower)) {
      return 'Prive Pemilik'
    }
    return null
  }

  if (/kopi|makan|lunch|dinner|sarapan|snack|resto|cafe|food|mie|nasi|ayam|bakso|burger|roti|gofood|grabfood/i.test(lower)) {
    return 'Food'
  }
  if (/bensin|pertamax|pertalite|gojek|grab|maxim|parkir|tol|kereta|krl|mrt|busway|ojek|taxi|transport/i.test(lower)) {
    return 'Transport'
  }
  if (/listrik|pln|wifi|indihome|biznet|pulsa|kuota|air|pdam|tagihan|bpjs|iuran|sewa|kos|kontrakan/i.test(lower)) {
    return 'Bills'
  }
  if (/baju|sepatu|tokopedia|shopee|lazada|tiktok|belanja|mall|skincare|tas|celana/i.test(lower)) {
    return 'Shopping'
  }
  if (/obat|apotek|dokter|klinik|rumah sakit|vitamin|paracetamol/i.test(lower)) {
    return 'Health'
  }
  if (/gaji|salary|payroll|upah|bonus|thr|prive/i.test(lower)) {
    return 'Salary'
  }
  if (/proyek|freelance|klien|side job|fee|desain|coding/i.test(lower)) {
    return 'Freelance'
  }
  return null
}
