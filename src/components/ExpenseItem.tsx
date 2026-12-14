import { useState } from 'react'
import type { Expense } from '../interfaces/Expense'
import { formatDate, formatMoney } from '../utils/format'
import CategoryBadge from './CategoryBadge'

interface ExpenseItemProps {
  expense: Expense
  isEditing: boolean
  onEdit: (expense: Expense) => void
  onDelete: (id: string) => void
}

function ExpenseItem({ expense, isEditing, onEdit, onDelete }: ExpenseItemProps) {
  // Silmeden önce "Silinsin mi?" diye sormak için
  const [confirming, setConfirming] = useState(false)

  return (
    <li
      className={`flex flex-col gap-3 rounded-xl bg-white p-4 shadow-sm ring-1 sm:flex-row sm:items-center ${
        isEditing ? 'ring-2 ring-amber-400' : 'ring-slate-200'
      }`}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{expense.title}</p>
        <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
          <CategoryBadge category={expense.category} />
          <span>{formatDate(expense.date)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <p className="text-lg font-semibold text-slate-900 sm:w-32 sm:text-right">
          {formatMoney(expense.amount)}
        </p>

        {confirming ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-600">Silinsin mi?</span>
            <button
              onClick={() => onDelete(expense.id)}
              className="rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-rose-700"
            >
              Evet
            </button>
            <button
              onClick={() => setConfirming(false)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50"
            >
              Hayır
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(expense)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
            >
              Düzenle
            </button>
            <button
              onClick={() => setConfirming(true)}
              className="rounded-lg border border-rose-200 px-3 py-1.5 text-sm font-medium text-rose-600 hover:bg-rose-50"
            >
              Sil
            </button>
          </div>
        )}
      </div>
    </li>
  )
}

export default ExpenseItem