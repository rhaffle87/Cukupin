import React from 'react'
import type { Transaction } from '@/lib/database.types'
import { ArrowDownLeft, ArrowUpRight, Edit3, Trash2 } from 'lucide-react'
import { currency } from '@/lib/finance'

interface TransactionRowProps {
  transaction: Transaction
  onDelete?: () => void
  onEdit?: () => void
}

export const TransactionRow = React.memo(function TransactionRow({ transaction: t, onDelete, onEdit }: TransactionRowProps) {
  return (
    <div className="transaction-row">
      <div className={`transaction-icon ${t.type}`}>
        {t.type === 'income' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
      </div>
      <div className="transaction-meta">
        <div className="flex items-center gap-1.5 flex-wrap">
          <strong className="truncate max-w-[200px] xs:max-w-xs">{t.description || t.note || t.category}</strong>
          {(t.note || '').match(/#[\w-]+/g)?.map(tag => (
            <span key={tag} className="rounded-md bg-green-soft px-1.5 py-0.2 text-[9px] font-bold text-green">
              {tag}
            </span>
          ))}
        </div>
        <span>
          {t.category} ·{' '}
          {(() => {
            const parts = (t.transaction_date || '').split('-').map(Number)
            const localDate =
              parts.length === 3 && parts.every((n) => !Number.isNaN(n))
                ? new Date(parts[0], parts[1] - 1, parts[2])
                : new Date(t.transaction_date)
            return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(localDate)
          })()}
          {t.payment_method && ` · ${t.payment_method}`}
        </span>
      </div>
      <strong className={`transaction-amount ${t.type} shrink-0`}>
        {t.type === 'income' ? '+' : '-'}
        {currency(Number(t.amount))}
      </strong>
      {(onDelete || onEdit) && (
        <div className="row-actions">
          {onEdit && (
            <button type="button" className="icon-button" onClick={onEdit} aria-label="Edit transaksi">
              <Edit3 size={15} />
            </button>
          )}
          {onDelete && (
            <button type="button" className="icon-button danger" onClick={onDelete} aria-label="Hapus transaksi">
              <Trash2 size={15} />
            </button>
          )}
        </div>
      )}
    </div>
  )
})
