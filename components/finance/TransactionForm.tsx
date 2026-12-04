import React, { useState } from 'react'
import type { LedgerScope, Transaction } from '@/lib/database.types'
import { SupabaseClient } from '@supabase/supabase-js'
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import { isoDate } from '@/lib/finance'
import { toast } from 'sonner'
import { formatRupiahInput, sanitizeNumericInput, transactionSchema } from '@/lib/validations/finance'
import { enqueueOfflineAction } from '@/lib/offlineQueue'
import { getCategoriesForScope, predictCategoryByScope } from '@/lib/constants/ledger'

interface TransactionFormProps {
  supabase: SupabaseClient | null
  userId?: string
  initial?: Transaction
  activeScope?: LedgerScope
  onDone: (saved?: Transaction) => void
}
const quickAmounts = [
  { label: '+10rb', value: 10000 },
  { label: '+25rb', value: 25000 },
  { label: '+50rb', value: 50000 },
  { label: '+100rb', value: 100000 },
  { label: '+250rb', value: 250000 },
  { label: '+500rb', value: 500000 },
]

const paymentMethods = [
  { label: 'Pilih metode (opsional)', value: '' },
  { label: 'QRIS', value: 'QRIS' },
  { label: 'Tunai / Cash', value: 'Cash' },
  { label: 'Transfer Bank', value: 'Transfer Bank' },
  { label: 'Kartu Debit / Kredit', value: 'Debit/Credit' },
  { label: 'E-Wallet', value: 'E-Wallet' },
]

export function TransactionForm({ supabase, userId, initial, activeScope = 'business', onDone }: TransactionFormProps) {
  const effectiveScope: LedgerScope = initial?.scope || activeScope
  const scopeCategories = getCategoriesForScope(effectiveScope)
  const categories =
    initial?.category && !scopeCategories.includes(initial.category)
      ? [initial.category, ...scopeCategories]
      : scopeCategories

  const [type, setType] = useState<'income' | 'expense'>(initial?.type || 'expense')
  const [amount, setAmount] = useState(initial ? formatRupiahInput(initial.amount) : '')
  const [category, setCategory] = useState(initial?.category || (effectiveScope === 'business' ? 'Bahan Baku (HPP)' : categories[0]))
  const [date, setDate] = useState(initial?.transaction_date || isoDate(new Date()))
  const [desc, setDesc] = useState(initial?.description || '')
  const [note, setNote] = useState(initial?.note || '')
  const [paymentMethod, setPaymentMethod] = useState<string>((initial as any)?.payment_method || '')
  const [busy, setBusy] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  function addPreset(val: number) {
    const current = sanitizeNumericInput(amount)
    setAmount(formatRupiahInput(current + val))
    setFormError(null)
  }

  function handleTypeChange(nextType: 'income' | 'expense') {
    setType(nextType)
    const incomeCats = ['Omzet Kasir', 'Penjualan Online', 'Salary', 'Freelance']
    if (nextType === 'income' && !incomeCats.includes(category)) {
      setCategory(effectiveScope === 'business' ? 'Omzet Kasir' : 'Salary')
    } else if (nextType === 'expense' && incomeCats.includes(category)) {
      setCategory(effectiveScope === 'business' ? 'Bahan Baku (HPP)' : 'Food')
    }
  }

  function handleDescChange(val: string) {
    setDesc(val)
    setFormError(null)
    const predicted = predictCategoryByScope(val, effectiveScope)
    if (predicted) {
      setCategory(predicted)
      if (['Salary', 'Freelance', 'Omzet Kasir', 'Penjualan Online'].includes(predicted)) {
        setType('income')
      } else if (type === 'income') {
        setType('expense')
      }
    }
  }

  function appendTag(tag: string) {
    if (note.includes(tag)) return
    setNote(prev => (prev ? `${prev} ${tag}` : tag))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setFormError(null)

    if (!userId) {
      toast.error('Silakan masuk untuk menyimpan transaksi.')
      return
    }

    if (!supabase && userId !== 'local-dev-user') {
      toast.error('Hubungkan Supabase dan masuk untuk menyimpan.')
      return
    }

    const numericAmount = sanitizeNumericInput(amount)
    const rawPayload = {
      type,
      amount: numericAmount,
      category,
      transaction_date: date,
      description: desc,
      note: note || null,
      payment_method: paymentMethod || null,
    }

    const parsed = transactionSchema.safeParse(rawPayload)
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message || 'Input tidak valid'
      setFormError(firstError)
      toast.error(firstError)
      return
    }

    setBusy(true)
    const payload = {
      user_id: userId,
      scope: effectiveScope,
      ...parsed.data,
    }

    if (userId === 'local-dev-user' || !supabase) {
      const stored = localStorage.getItem('cukupin_local_transactions')
      const localTxs: Transaction[] = stored ? JSON.parse(stored) : []
      const savedTx: Transaction = {
        id: initial?.id || 'tx-' + Date.now(),
        created_at: initial?.created_at || new Date().toISOString(),
        user_id: userId || 'local-dev-user',
        scope: effectiveScope,
        ...parsed.data,
      } as Transaction

      const updated = initial
        ? localTxs.map(t => (t.id === initial.id ? savedTx : t))
        : [savedTx, ...localTxs]

      localStorage.setItem('cukupin_local_transactions', JSON.stringify(updated))
      setBusy(false)
      toast.success(initial ? 'Transaksi diperbarui (Local).' : 'Transaksi dicatat (Local).')
      onDone(savedTx)
      return
    }

    // Offline queue check for authenticated Supabase users
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      const offlineTx: Transaction = {
        id: initial?.id || 'offline-' + Date.now(),
        created_at: initial?.created_at || new Date().toISOString(),
        user_id: userId || 'user',
        ...parsed.data,
      } as Transaction

      enqueueOfflineAction({
        userId: userId || 'user',
        action: initial ? 'update' : 'insert',
        targetId: initial?.id,
        payload: initial ? parsed.data : payload,
      })

      setBusy(false)
      toast.success(initial ? 'Pembaruan disimpan dalam antrean offline.' : 'Tersimpan dalam antrean offline!')
      onDone(offlineTx)
      return
    }

    let result = initial
      ? await supabase.from('transactions').update(payload).eq('id', initial.id).select().single()
      : await supabase.from('transactions').insert(payload).select().single()

    // Resilient fallback if remote Supabase schema has not run migration for payment_method column
    if (result.error && (result.error.message?.includes('payment_method') || result.error.code === 'PGRST204')) {
      const { payment_method, ...fallbackPayload } = payload as any
      const mergedNote = payment_method
        ? (fallbackPayload.note ? `${fallbackPayload.note} [Metode: ${payment_method}]` : `[Metode: ${payment_method}]`)
        : fallbackPayload.note

      const retryPayload = {
        ...fallbackPayload,
        note: mergedNote || null,
      }

      result = initial
        ? await supabase.from('transactions').update(retryPayload).eq('id', initial.id).select().single()
        : await supabase.from('transactions').insert(retryPayload).select().single()
    }

    setBusy(false)

    if (result.error) {
      if (typeof navigator !== 'undefined' && (!navigator.onLine || result.error.message?.includes('fetch'))) {
        const offlineTx: Transaction = {
          id: initial?.id || 'offline-' + Date.now(),
          created_at: initial?.created_at || new Date().toISOString(),
          user_id: userId || 'user',
          ...parsed.data,
        } as Transaction

        enqueueOfflineAction({
          userId: userId || 'user',
          action: initial ? 'update' : 'insert',
          targetId: initial?.id,
          payload: initial ? parsed.data : payload,
        })

        toast.warning('Koneksi terputus. Transaksi disimpan dalam antrean offline.')
        onDone(offlineTx)
      } else {
        toast.error(result.error.message)
      }
    } else {
      toast.success(initial ? 'Transaksi diperbarui.' : 'Transaksi dicatat.')
      onDone(result.data as Transaction)
    }
  }

  const todayStr = isoDate(new Date())
  const yesterdayStr = isoDate(new Date(Date.now() - 86400000))

  return (
    <form className="transaction-form" onSubmit={submit}>
      <div className="segmented">
        <button
          type="button"
          className={type === 'expense' ? 'selected expense' : ''}
          onClick={() => handleTypeChange('expense')}
        >
          <ArrowUpRight size={15} /> Pengeluaran
        </button>
        <button
          type="button"
          className={type === 'income' ? 'selected income' : ''}
          onClick={() => handleTypeChange('income')}
        >
          <ArrowDownLeft size={15} /> Pemasukan
        </button>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-bold text-ink">Nama / Deskripsi</span>
        <input
          required
          value={desc}
          onChange={e => handleDescChange(e.target.value)}
          placeholder={
            effectiveScope === 'business'
              ? 'Contoh: Omzet kasir sesi pagi atau Beli susu segar'
              : 'Contoh: Makan siang atau Beli kopi'
          }
          className="w-full h-11 px-3.5 py-2.5 rounded-xl border border-line bg-[#fcfcf8] text-sm text-ink focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none transition-all placeholder:text-muted/60"
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-bold text-ink">Jumlah (Rp)</span>
        <input
          type="text"
          inputMode="numeric"
          required
          value={amount}
          onChange={e => {
            setAmount(formatRupiahInput(e.target.value))
            setFormError(null)
          }}
          placeholder="0"
          className="w-full h-11 px-3.5 py-2.5 rounded-xl border border-line bg-[#fcfcf8] text-base text-ink focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none font-semibold font-numeric tabular-nums transition-all placeholder:text-muted/60"
        />
      </label>

      {/* Quick Amount Chips */}
      <div className="flex flex-wrap gap-1.5 -mt-1 mb-2">
        {quickAmounts.map(q => (
          <button
            key={q.value}
            type="button"
            onClick={() => addPreset(q.value)}
            className="rounded-lg border border-line bg-paper px-2 py-1 text-[11px] font-bold text-muted hover:border-green/50 hover:bg-green-soft hover:text-green transition-all active:scale-95 cursor-pointer"
          >
            {q.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-bold text-ink">Kategori</span>
          <select value={category} onChange={e => setCategory(e.target.value)} className="w-full h-11 px-3.5 py-2.5 rounded-xl border border-line bg-[#fcfcf8] text-sm text-ink focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none transition-all cursor-pointer">
            {categories.map(c => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-ink">
            <span>Tanggal</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setDate(todayStr)}
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold transition-colors cursor-pointer ${
                  date === todayStr ? 'bg-green text-white' : 'bg-line/70 text-muted hover:text-ink'
                }`}
              >
                Hari ini
              </button>
              <button
                type="button"
                onClick={() => setDate(yesterdayStr)}
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold transition-colors cursor-pointer ${
                  date === yesterdayStr ? 'bg-green text-white' : 'bg-line/70 text-muted hover:text-ink'
                }`}
              >
                Kemarin
              </button>
            </div>
          </div>
          <input type="date" required value={date} onChange={e => setDate(e.target.value)} className="w-full h-11 px-3.5 py-2.5 rounded-xl border border-line bg-[#fcfcf8] text-sm text-ink focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none transition-all" />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
        <label className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-ink">
            <span>Metode Bayar</span>
            <span className="text-[11px] font-normal text-muted">(opsional)</span>
          </div>
          <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)} className="w-full h-11 px-3.5 py-2.5 rounded-xl border border-line bg-[#fcfcf8] text-sm text-ink focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none transition-all cursor-pointer">
            {paymentMethods.map(p => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-ink">
            <span>Catatan</span>
            <span className="text-[11px] font-normal text-muted">(opsional)</span>
          </div>
          <input value={note} onChange={e => setNote(e.target.value)} placeholder="Misal: Sarapan bareng tim" className="w-full h-11 px-3.5 py-2.5 rounded-xl border border-line bg-[#fcfcf8] text-sm text-ink focus-visible:ring-2 focus-visible:ring-green focus-visible:outline-none transition-all placeholder:text-muted/60" />
        </label>
      </div>

      {/* Quick Tag Suggestion Chips */}
      <div className="flex flex-wrap items-center gap-1.5 -mt-1 mb-2">
        <span className="text-[10px] font-bold text-muted uppercase">Tag:</span>
        {(effectiveScope === 'business'
          ? ['#omzet-offline', '#omzet-online', '#hpp-bahan', '#hpp-stok', '#operasional', '#prive']
          : ['#rutin', '#jajan', '#liburan', '#keluarga', '#kantor', '#urgent']
        ).map(t => (
          <button
            key={t}
            type="button"
            onClick={() => appendTag(t)}
            className="rounded-md border border-line bg-paper px-2 py-0.5 text-[10px] font-semibold text-muted hover:border-green hover:bg-green-soft hover:text-green transition-colors"
          >
            {t}
          </button>
        ))}
      </div>

      {formError && (
        <p className="text-xs font-bold text-coral bg-coral/10 p-2.5 rounded-xl text-center">
          {formError}
        </p>
      )}

      <button className="button primary wide" disabled={busy}>
        {busy ? 'Menyimpan...' : initial ? 'Simpan perubahan' : 'Simpan transaksi'}
      </button>
    </form>
  )
}
