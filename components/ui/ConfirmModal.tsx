'use client'

import React from 'react'
import { Modal } from './Modal'

interface ConfirmModalProps {
  title: string
  message: React.ReactNode
  confirmLabel?: string
  cancelLabel?: string
  tone?: 'danger' | 'primary'
  busy?: boolean
  onConfirm: () => void | Promise<void>
  onCancel: () => void
}

export function ConfirmModal({
  title,
  message,
  confirmLabel = 'Ya, Lanjutkan',
  cancelLabel = 'Batal',
  tone = 'danger',
  busy = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const confirmClasses =
    tone === 'danger'
      ? 'bg-coral text-white hover:bg-coral/90'
      : 'bg-ink text-white hover:bg-ink/90'

  return (
    <Modal title={title} onClose={() => { if (!busy) onCancel() }} className="max-w-md">
      <div className="space-y-4">
        <div className="text-xs sm:text-sm text-muted leading-relaxed">{message}</div>
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-line/50">
          <button
            type="button"
            disabled={busy}
            onClick={onCancel}
            className="rounded-xl px-4 py-2 text-xs font-semibold text-muted hover:bg-black/5 transition-colors cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className={`rounded-xl px-4 py-2 text-xs font-bold shadow-xs active:scale-95 transition-all cursor-pointer disabled:opacity-60 ${confirmClasses}`}
          >
            {busy ? 'Memproses...' : confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  )
}
