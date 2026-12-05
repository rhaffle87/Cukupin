import React, { useEffect, useState } from 'react'
import { Brand } from '@/components/ui/Brand'
import { Bell, FileText, Home as HomeIcon, Lock, LogOut, Menu, Plus, Receipt, ShieldCheck, ShoppingBag, Sparkles, Store, Target, User, WifiOff, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { DailyReminderModal } from '@/components/finance/DailyReminderModal'
import { InstallPrompt } from '@/components/pwa/InstallPrompt'
import { ScreenLockOverlay } from '@/components/security/ScreenLockOverlay'
import { SecuritySettingsModal } from '@/components/security/SecuritySettingsModal'
import { useScreenLock } from '@/context/ScreenLockContext'
import { useAutoRecurringBills } from '@/hooks/useAutoRecurringBills'
import { syncOfflineQueue } from '@/lib/offlineQueue'
import { useFinance } from '@/context/FinanceContext'
import { toast } from 'sonner'

interface AppShellProps {
  children: React.ReactNode
  user: { id?: string; email?: string } | null
  onSignOut: () => void
}

export function AppShell({ children, user, onSignOut }: AppShellProps) {
  const [open, setOpen] = useState(false)
  const [showReminderModal, setShowReminderModal] = useState(false)
  const [showSecurityModal, setShowSecurityModal] = useState(false)
  const [isOffline, setIsOffline] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { supabase, refresh, bills, logRecurringBillAsTransaction, loading, activeScope, setActiveScope } = useFinance()
  const { isConfigured, lockScreen } = useScreenLock()

  const navItems = [
    { href: '/dashboard', label: 'Ringkasan', icon: HomeIcon },
    { href: '/transactions', label: 'Transaksi', icon: Receipt },
    { href: '/reports', label: 'Laporan', icon: FileText },
    { href: '/goals', label: activeScope === 'business' ? 'Target modal' : 'Target tabungan', icon: Target },
    { href: '/wishlist', label: activeScope === 'business' ? 'Aset Capex' : 'Keinginan', icon: ShoppingBag },
  ]

  // Bootstrap automated background worker for recurring bills
  useAutoRecurringBills({
    bills,
    logRecurringBillAsTransaction,
    loading,
  })

  const handleOpenNewTx = () => {
    if (pathname === '/transactions') {
      window.dispatchEvent(new CustomEvent('cukupin:open-new-tx'))
    } else {
      router.push('/transactions?new=1')
    }
  }

  useEffect(() => {
    if (typeof window === 'undefined') return

    setIsOffline(!navigator.onLine)

    const handleOnline = async () => {
      setIsOffline(false)
      if (supabase && user?.id && user.id !== 'local-dev-user') {
        const { syncedCount } = await syncOfflineQueue(supabase, user.id)
        if (syncedCount > 0) {
          toast.success(`Koneksi kembali! ${syncedCount} transaksi offline berhasil disinkronkan.`)
          refresh()
        } else {
          toast.success('Koneksi internet kembali normal.')
        }
      } else {
        toast.success('Koneksi internet kembali normal.')
      }
    }

    const handleOffline = () => {
      setIsOffline(true)
      toast.warning('Mode Offline aktif. Transaksi baru tetap tersimpan di perangkat.')
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [supabase, user?.id, refresh])

  React.useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
      }
      if (
        (e.key === 'n' || e.key === 'N') &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)
      ) {
        window.dispatchEvent(new CustomEvent('cukupin:open-new-tx'))
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Active Daily Reminder Scheduler (checks every 30s while app tab is open)
  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return

    const checkReminder = () => {
      try {
        if (localStorage.getItem('cukupin_reminder_enabled') !== 'true') return
        if (Notification.permission !== 'granted') return

        const targetTime = localStorage.getItem('cukupin_reminder_time') || '20:00'
        const now = new Date()
        const hh = String(now.getHours()).padStart(2, '0')
        const mm = String(now.getMinutes()).padStart(2, '0')
        const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
        const lastFired = localStorage.getItem('cukupin_reminder_last_fired_date')

        if (`${hh}:${mm}` === targetTime && lastFired !== todayStr) {
          localStorage.setItem('cukupin_reminder_last_fired_date', todayStr)
          new Notification('Cukupin™ · Pengingat Catat Kas', {
            body:
              activeScope === 'business'
                ? 'Jangan lupa catat omzet tutup shift dan belanja bahan baku hari ini.'
                : 'Yuk catat pengeluaran harianmu biar keuangan pribadi tetap tenang.',
            icon: '/icon-192.png',
            badge: '/icon.png',
          })
        }
      } catch {
        // ignore notification runtime errors
      }
    }

    checkReminder()
    const interval = setInterval(checkReminder, 30000)
    return () => clearInterval(interval)
  }, [activeScope])

  return (
    <div className="flex h-screen w-full overflow-hidden bg-sidebar font-sans text-ink selection:bg-green-soft selection:text-green">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-sidebar p-5 transition-transform duration-300 md:static md:w-20 md:p-3 md:translate-x-0 md:border-r md:border-sidebar-border lg:w-[260px] lg:p-6 ${open ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}`}>
        <div className="mb-6 flex items-center justify-between md:justify-center lg:justify-between">
          <div className="hidden md:block lg:hidden">
            <Brand compact />
          </div>
          <div className="md:hidden lg:block">
            <Brand />
          </div>
          <button 
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-black/5 md:hidden" 
            onClick={() => setOpen(false)} 
            aria-label="Tutup menu"
          >
            <X size={20} />
          </button>
        </div>

        {isOffline && (
          <div className="mb-4 flex items-center gap-2 rounded-xl bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-800 border border-amber-500/20">
            <WifiOff size={14} className="shrink-0 text-amber-700" />
            <span>Mode Offline aktif</span>
          </div>
        )}

        {/* Dual-Ledger Scope Switcher (UMKM Primary / Personal) */}
        <div className="mb-4 rounded-2xl border border-sidebar-border bg-card/85 p-1.5 shadow-2xs md:hidden lg:block">
          <div className="px-2 pb-1.5 pt-0.5 flex items-center justify-between text-[9px] font-bold tracking-widest text-muted uppercase">
            <span>BUKU KAS</span>
            <span className={activeScope === 'business' ? 'text-green' : 'text-blue'}>
              {activeScope === 'business' ? 'UMKM' : 'PRIBADI'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1" role="group" aria-label="Pilih buku kas">
            <button
              type="button"
              onClick={() => setActiveScope('business')}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-bold transition-all cursor-pointer ${
                activeScope === 'business'
                  ? 'bg-ink text-white shadow-xs'
                  : 'text-muted hover:bg-black/5 hover:text-ink'
              }`}
            >
              <Store size={13} />
              <span>Usaha</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveScope('personal')}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-bold transition-all cursor-pointer ${
                activeScope === 'personal'
                  ? 'bg-blue text-white shadow-xs'
                  : 'text-muted hover:bg-black/5 hover:text-ink'
              }`}
            >
              <User size={13} />
              <span>Pribadi</span>
            </button>
          </div>
        </div>

        {/* Tablet compact switcher */}
        <button
          type="button"
          onClick={() => setActiveScope(activeScope === 'business' ? 'personal' : 'business')}
          title={activeScope === 'business' ? 'Mode Usaha (UMKM) — klik untuk ganti ke Pribadi' : 'Mode Kas Pribadi — klik untuk ganti ke Usaha'}
          className="mb-3 hidden md:flex lg:hidden flex-col items-center justify-center gap-1 rounded-xl border border-sidebar-border bg-card py-2 px-1 text-[9px] font-bold text-ink shadow-2xs cursor-pointer hover:bg-black/5"
        >
          {activeScope === 'business' ? <Store size={16} className="text-green" /> : <User size={16} className="text-blue" />}
          <span>{activeScope === 'business' ? 'UMKM' : 'Pribadi'}</span>
        </button>
        
        <div className="mb-3 px-3 text-[10px] font-bold tracking-widest text-muted/90 uppercase md:hidden lg:block">
          MENU UTAMA
        </div>
        
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                title={item.label}
                className={`group relative flex items-center gap-3 rounded-xl transition-all ${isActive ? 'bg-card text-ink shadow-[0_4px_14px_rgba(30,50,73,0.06)] border border-sidebar-border/60 font-bold' : 'text-muted font-medium hover:bg-black/5 hover:text-ink'} px-3 py-3 md:flex-col md:gap-1 md:py-2.5 md:px-1 lg:flex-row lg:gap-3 lg:px-3 lg:py-3`}
              >
                <Icon size={19} className={isActive ? 'text-green' : 'text-muted group-hover:text-ink transition-colors'} />
                <span className="text-xs md:text-[9px] md:font-semibold md:leading-tight lg:text-xs truncate max-w-full text-center lg:text-left">
                  {item.label}
                </span>
                {isActive && (
                  <span className="absolute right-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-green shadow-[0_0_8px_rgba(62,143,104,0.6)] md:hidden lg:block" />
                )}
              </Link>
            )
          })}
        </nav>
        
        <div className="mt-auto pt-4 border-t border-sidebar-border flex flex-col items-stretch md:items-center lg:items-stretch">
          <div className="mb-3 flex items-center gap-3 p-2 lg:p-2.5 rounded-2xl bg-card/75 border border-sidebar-border/80 shadow-2xs justify-start md:justify-center lg:justify-start w-full">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue/10 font-display text-sm font-bold text-blue">
              {user?.email?.slice(0, 1).toUpperCase() || 'C'}
            </div>
            <div className="flex md:hidden lg:flex min-w-0 flex-col text-left">
              <div className="flex items-center gap-1.5 min-w-0">
                <strong className="truncate text-sm leading-tight text-ink">
                  {user?.email?.split('@')[0] || 'User'}
                </strong>
                <span className="shrink-0 rounded-md bg-green-soft px-1.5 py-0.5 text-[9px] font-bold text-green uppercase">
                  Early Access
                </span>
              </div>
              <small className="truncate text-[11px] text-muted">
                {user?.email || 'Belum terhubung'}
              </small>
            </div>
          </div>
          <button 
            className="mb-1 flex w-full items-center justify-start md:justify-center lg:justify-start gap-2.5 rounded-xl p-2.5 lg:px-3 lg:py-2 text-xs font-semibold text-muted transition-colors hover:bg-black/5 hover:text-ink cursor-pointer" 
            onClick={() => setShowSecurityModal(true)}
            title="Keamanan PIN & Biometrik"
          >
            <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
            <span className="inline md:hidden lg:inline">Kunci PIN &amp; Biometrik</span>
          </button>
          {isConfigured && (
            <button 
              className="mb-1 flex w-full items-center justify-start md:justify-center lg:justify-start gap-2.5 rounded-xl p-2.5 lg:px-3 lg:py-2 text-xs font-semibold text-muted transition-colors hover:bg-black/5 hover:text-ink cursor-pointer" 
              onClick={lockScreen}
              title="Kunci Layar Sekarang"
            >
              <Lock size={16} className="text-ink shrink-0" />
              <span className="inline md:hidden lg:inline">Kunci Layar</span>
            </button>
          )}
          <button 
            className="mb-1 flex w-full items-center justify-start md:justify-center lg:justify-start gap-2.5 rounded-xl p-2.5 lg:px-3 lg:py-2 text-xs font-semibold text-muted transition-colors hover:bg-black/5 hover:text-ink cursor-pointer" 
            onClick={() => setShowReminderModal(true)}
            title="Pengingat Harian"
          >
            <Bell size={16} className="text-green shrink-0" />
            <span className="inline md:hidden lg:inline">Pengingat Harian</span>
          </button>
          <button 
            className="flex w-full items-center justify-start md:justify-center lg:justify-start gap-2.5 rounded-xl p-2.5 lg:px-3 lg:py-2.5 text-xs font-medium text-coral transition-colors hover:bg-coral/10 hover:text-coral-dark cursor-pointer" 
            onClick={onSignOut}
            title="Keluar"
          >
            <LogOut size={16} className="shrink-0" />
            <span className="inline md:hidden lg:inline">Keluar</span>
          </button>
        </div>
      </aside>
      
      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-paper">
        
        {/* Mobile Header */}
        <header className="flex items-center justify-between border-b border-line bg-card p-4 md:hidden">
          <div className="flex items-center gap-2">
            <button 
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-black/5" 
              onClick={() => setOpen(true)} 
              aria-label="Buka menu"
            >
              <Menu size={20} />
            </button>
            <Brand compact />
            {isOffline && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-mono font-medium text-amber-800 border border-amber-500/20">
                <WifiOff size={10} /> Offline
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveScope(activeScope === 'business' ? 'personal' : 'business')}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[10px] font-bold transition-all cursor-pointer ${
                activeScope === 'business'
                  ? 'border-green/30 bg-green-soft text-green'
                  : 'border-blue/30 bg-blue-soft text-blue'
              }`}
              title="Ganti Buku Kas Usaha / Pribadi"
            >
              {activeScope === 'business' ? <Store size={12} /> : <User size={12} />}
              <span>{activeScope === 'business' ? 'UMKM' : 'Pribadi'}</span>
            </button>
            {isConfigured && (
              <button 
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-line bg-card text-ink shadow-2xs transition-transform active:scale-95 cursor-pointer hover:bg-black/5" 
                onClick={lockScreen}
                aria-label="Kunci Layar Sekarang"
                title="Kunci Layar Sekarang"
              >
                <Lock size={18} />
              </button>
            )}
            <button 
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-ink !text-white shadow-xs transition-transform active:scale-95 cursor-pointer" 
              onClick={handleOpenNewTx}
              aria-label="Tambah catatan baru"
              title="Tambah catatan baru"
            >
              <Plus size={20} />
            </button>
          </div>
        </header>
        
        <main className="flex-1 overflow-y-auto p-3.5 sm:p-4 md:p-5 lg:p-8 bg-paper">
          <div className="pb-28 md:pb-0">
            {children}
          </div>
        </main>
        
        {/* Mobile Bottom Nav */}
        <nav className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-line bg-card/90 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] pt-2.5 backdrop-blur-md md:hidden">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-[44px] min-w-[48px] flex-col items-center justify-center gap-1 transition-colors"
              >
                <div className={`flex h-7 w-7 items-center justify-center rounded-full transition-all ${isActive ? 'bg-green/10 text-green' : 'text-muted'}`}>
                  <Icon size={19} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[9px] ${isActive ? 'font-bold text-ink' : 'font-medium text-muted'}`}>
                  {item.label}
                </span>
              </Link>
            )
          })}
        </nav>
      </div>
      
      {/* Mobile Scrim */}
      {open && (
        <div 
          className="fixed inset-0 z-30 bg-ink/20 backdrop-blur-sm transition-opacity md:hidden" 
          onClick={() => setOpen(false)} 
        />
      )}

      {showReminderModal && (
        <DailyReminderModal onClose={() => setShowReminderModal(false)} activeScope={activeScope} />
      )}

      {showSecurityModal && (
        <SecuritySettingsModal
          isOpen={showSecurityModal}
          onClose={() => setShowSecurityModal(false)}
        />
      )}

      <ScreenLockOverlay />

      <InstallPrompt />
    </div>
  )
}
