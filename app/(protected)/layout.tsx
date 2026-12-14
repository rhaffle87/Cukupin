'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { AppShell } from '@/components/layout/AppShell'
import { Brand } from '@/components/ui/Brand'

import { FinanceProvider } from '@/context/FinanceContext'
import { ScreenLockProvider } from '@/context/ScreenLockContext'
import { clearScreenLockConfig, setSessionUnlocked } from '@/lib/security/screenLock'
import { STORAGE_KEYS } from '@/lib/constants/site'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const supabase = useMemo(() => createClient(), [])
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    const isLocalhost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.hostname.endsWith('.local'))

    const isExplicitlyLoggedOut =
      typeof window !== 'undefined' &&
      localStorage.getItem('cukupin_dev_logged_out') === 'true'

    if (!supabase) {
      if (isLocalhost && !isExplicitlyLoggedOut) {
        setUser({ id: 'local-dev-user', email: 'developer@cukupin.local' })
      } else {
        router.push('/auth/login')
      }
      setChecking(false)
      return
    }

    let cancelled = false

    const initAuth = async () => {
      try {
        const { data: sessionData } = await supabase.auth.getSession()
        if (cancelled) return

        const sessionUser = sessionData?.session?.user
        if (sessionUser) {
          setUser({ id: sessionUser.id, email: sessionUser.email })
          setChecking(false)
        }

        const { data: userData, error } = await supabase.auth.getUser()
        if (cancelled) return

        if (userData?.user) {
          setUser({ id: userData.user.id, email: userData.user.email })
          setChecking(false)
        } else if (error && sessionUser) {
          // Preserve cached session user when offline or Supabase auth check fails transiently
          setChecking(false)
        } else if (isLocalhost && !isExplicitlyLoggedOut) {
          setUser({ id: 'local-dev-user', email: 'developer@cukupin.local' })
          setChecking(false)
        } else if (!sessionUser || (userData && !userData.user && !error)) {
          setUser(null)
          setChecking(false)
          router.push('/auth/login')
        }
      } catch {
        if (cancelled) return
        if (isLocalhost && !isExplicitlyLoggedOut) {
          setUser({ id: 'local-dev-user', email: 'developer@cukupin.local' })
        }
        setChecking(false)
      }
    }

    initAuth()

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (cancelled) return
      if (session?.user) {
        setUser({ id: session.user.id, email: session.user.email })
      } else if (isLocalhost && !isExplicitlyLoggedOut) {
        setUser({ id: 'local-dev-user', email: 'developer@cukupin.local' })
      } else {
        setUser(null)
        router.push('/auth/login')
      }
    })

    return () => {
      cancelled = true
      listener.subscription.unsubscribe()
    }
  }, [supabase, router])

  if (checking) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-paper p-6 text-center text-muted">
        <Brand />
        <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-muted">
          <span className="h-2 w-2 animate-ping rounded-full bg-green" />
          <span>Menyiapkan catatanmu...</span>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect to /login
  }

  return (
    <FinanceProvider supabase={supabase} user={user}>
      <ScreenLockProvider>
        <AppShell
          user={user}
          onSignOut={async () => {
            if (typeof window !== 'undefined') {
              localStorage.removeItem(STORAGE_KEYS.OFFLINE_QUEUE)
              localStorage.removeItem(STORAGE_KEYS.ACTIVE_SCOPE)
              clearScreenLockConfig()
              setSessionUnlocked(false)
              if (user?.id === 'local-dev-user') {
                localStorage.setItem('cukupin_dev_logged_out', 'true')
              }
            }
            if (user?.id === 'local-dev-user') {
              setUser(null)
              router.push('/auth/login')
              return
            }
            await supabase?.auth.signOut()
            setUser(null)
            router.push('/auth/login')
          }}
        >
          {children}
        </AppShell>
      </ScreenLockProvider>
    </FinanceProvider>
  )
}
