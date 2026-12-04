'use client'

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { SupabaseClient } from '@supabase/supabase-js'
import { useFinanceData } from '@/hooks/useFinanceData'
import type {
  Transaction,
  SavingGoal,
  WishlistItem,
  RecurringBill,
  CategoryBudget,
  LedgerScope,
} from '@/lib/database.types'
import { STORAGE_KEYS } from '@/lib/constants/site'
import { isoDate, currency } from '@/lib/finance'
import { enqueueOfflineAction } from '@/lib/offlineQueue'
import { toast } from 'sonner'

interface FinanceContextType {
  supabase: SupabaseClient | null
  user: { id: string; email?: string } | null
  activeScope: LedgerScope
  setActiveScope: (scope: LedgerScope) => void
  transactions: Transaction[]
  goals: SavingGoal[]
  wishlist: WishlistItem[]
  bills: RecurringBill[]
  budgets: CategoryBudget[]
  allTransactions: Transaction[]
  allGoals: SavingGoal[]
  allWishlist: WishlistItem[]
  allBills: RecurringBill[]
  allBudgets: CategoryBudget[]
  loading: boolean
  refresh: () => Promise<void>
  setTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>
  setGoals: React.Dispatch<React.SetStateAction<SavingGoal[]>>
  setWishlist: React.Dispatch<React.SetStateAction<WishlistItem[]>>
  setBills: React.Dispatch<React.SetStateAction<RecurringBill[]>>
  setBudgets: React.Dispatch<React.SetStateAction<CategoryBudget[]>>
  logRecurringBillAsTransaction: (bill: RecurringBill) => Promise<boolean>
  recordPriveTransfer: (amount: number, paymentMethod?: string, note?: string) => Promise<boolean>
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined)

export function FinanceProvider({
  supabase,
  user,
  children,
}: {
  supabase: SupabaseClient | null
  user: { id: string; email?: string } | null
  children: React.ReactNode
}) {
  const financeData = useFinanceData(supabase, user?.id)
  const [activeScope, setActiveScopeState] = useState<LedgerScope>('business')

  useEffect(() => {
    if (typeof window === 'undefined') return
    const saved = localStorage.getItem(STORAGE_KEYS.ACTIVE_SCOPE)
    if (saved === 'business' || saved === 'personal') {
      setActiveScopeState(saved)
    }
  }, [])

  const setActiveScope = useCallback((scope: LedgerScope) => {
    setActiveScopeState(scope)
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_SCOPE, scope)
    }
  }, [])

  const scopedTransactions = useMemo(
    () => financeData.transactions.filter((t) => (t.scope || 'business') === activeScope),
    [financeData.transactions, activeScope]
  )
  const scopedGoals = useMemo(
    () => financeData.goals.filter((g) => (g.scope || 'business') === activeScope),
    [financeData.goals, activeScope]
  )
  const scopedWishlist = useMemo(
    () => financeData.wishlist.filter((w) => (w.scope || 'business') === activeScope),
    [financeData.wishlist, activeScope]
  )
  const scopedBills = useMemo(
    () => financeData.bills.filter((b) => (b.scope || 'business') === activeScope),
    [financeData.bills, activeScope]
  )
  const scopedBudgets = useMemo(
    () => financeData.budgets.filter((b) => (b.scope || 'business') === activeScope),
    [financeData.budgets, activeScope]
  )

  const recordPriveTransfer = useCallback(
    async (amount: number, paymentMethod = 'Transfer Bank', note = ''): Promise<boolean> => {
      if (amount <= 0) {
        toast.error('Nominal prive harus lebih dari 0.')
        return false
      }

      const today = isoDate(new Date())
      const cleanNote = note.trim()
      const businessTx = {
        user_id: user?.id || 'local-dev-user',
        type: 'expense' as const,
        description: 'Penarikan Prive Pemilik (Kas Usaha → Pribadi)',
        amount,
        category: 'Prive Pemilik',
        transaction_date: today,
        note: cleanNote ? `${cleanNote} #prive` : 'Pemisahan kas usaha & pribadi #prive',
        payment_method: paymentMethod,
        scope: 'business' as const,
      }
      const personalTx = {
        user_id: user?.id || 'local-dev-user',
        type: 'income' as const,
        description: 'Penerimaan Gaji / Prive dari Kas Usaha',
        amount,
        category: 'Salary',
        transaction_date: today,
        note: cleanNote ? `${cleanNote} #prive-owner` : 'Transfer prive dari buku kas usaha #prive-owner',
        payment_method: paymentMethod,
        scope: 'personal' as const,
      }

      if (user?.id === 'local-dev-user' || !supabase) {
        const stored = localStorage.getItem(STORAGE_KEYS.LOCAL_TRANSACTIONS)
        const existing: Transaction[] = stored ? JSON.parse(stored) : []
        const nowIso = new Date().toISOString()
        const bRow: Transaction = { id: 'tx-b-' + Date.now(), created_at: nowIso, ...businessTx }
        const pRow: Transaction = { id: 'tx-p-' + (Date.now() + 1), created_at: nowIso, ...personalTx }
        const updated = [bRow, pRow, ...existing]
        localStorage.setItem(STORAGE_KEYS.LOCAL_TRANSACTIONS, JSON.stringify(updated))
        financeData.setTransactions(updated)
        toast.success(`Prive ${currency(amount)} dicatat ke Kas Usaha & Kas Pribadi.`)
        return true
      }

      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        enqueueOfflineAction({
          userId: user?.id || 'user',
          action: 'insert',
          table: 'transactions',
          payload: [businessTx, personalTx],
        })
        toast.info('Transfer prive disimpan ke antrean offline.')
        return true
      }

      const { data, error } = await supabase
        .from('transactions')
        .insert([businessTx, personalTx])
        .select()

      if (error) {
        toast.error('Gagal mencatat transfer prive: ' + error.message)
        return false
      }

      if (data) {
        financeData.setTransactions((prev) => [...(data as Transaction[]), ...prev])
      }
      toast.success(`Prive ${currency(amount)} berhasil ditransfer dari Kas Usaha ke Kas Pribadi!`)
      financeData.refresh()
      return true
    },
    [user?.id, supabase, financeData]
  )

  const value: FinanceContextType = {
    supabase,
    user,
    activeScope,
    setActiveScope,
    transactions: scopedTransactions,
    goals: scopedGoals,
    wishlist: scopedWishlist,
    bills: scopedBills,
    budgets: scopedBudgets,
    allTransactions: financeData.transactions,
    allGoals: financeData.goals,
    allWishlist: financeData.wishlist,
    allBills: financeData.bills,
    allBudgets: financeData.budgets,
    loading: financeData.loading,
    refresh: financeData.refresh,
    setTransactions: financeData.setTransactions,
    setGoals: financeData.setGoals,
    setWishlist: financeData.setWishlist,
    setBills: financeData.setBills,
    setBudgets: financeData.setBudgets,
    logRecurringBillAsTransaction: financeData.logRecurringBillAsTransaction,
    recordPriveTransfer,
  }

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
}

export function useFinance() {
  const context = useContext(FinanceContext)
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider')
  }
  return context
}
