import type { Expense } from '../interfaces/Expense'
import ExpenseItem from './ExpenseItem'

interface ExpenseListProps {
  expenses: Expense[]
  editingId: string | null
  onEdit: (expense: Expense) => void
  onDelete: (id: string) => void
}

function ExpenseList({ expenses, editingId, onEdit, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-slate-300 p-8 text-center text-slate-500">
        Henüz harcama yok. Soldaki formdan ilk harcamanı ekle.
      </div>
    )
  }

  return (
    <ul className="space-y-3">
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          isEditing={expense.id === editingId}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default ExpenseList