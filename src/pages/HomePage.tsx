import { useEffect, useState } from 'react'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'
import Summary from '../components/Summary'
import { CATEGORIES } from '../interfaces/Expense'
import type { Category, Expense, ExpenseFormData } from '../interfaces/Expense'
import { loadExpenses, saveExpenses } from '../utils/storage'

function HomePage() {
  const [expenses, setExpenses] = useState<Expense[]>(() => loadExpenses())
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null)
  const [filter, setFilter] = useState<Category | 'Tümü'>('Tümü')

  // Liste her değiştiğinde LocalStorage'a kaydet
  useEffect(() => {
    saveExpenses(expenses)
  }, [expenses])

  // EKLE (Create)
  function addExpense(data: ExpenseFormData) {
    const newExpense: Expense = { id: Date.now().toString(), ...data }
    setExpenses((prev) => [newExpense, ...prev])
  }

  // GÜNCELLE (Update)
  function updateExpense(data: ExpenseFormData) {
    if (!editingExpense) return
    setExpenses((prev) =>
      prev.map((expense) =>
        expense.id === editingExpense.id ? { ...expense, ...data } : expense,
      ),
    )
    setEditingExpense(null)
  }

  // SİL (Delete)
  function deleteExpense(id: string) {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
    if (editingExpense?.id === id) setEditingExpense(null)
  }

  function startEditing(expense: Expense) {
    setEditingExpense(expense)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // LİSTELE (Read): kategoriye göre filtrele, en yeni tarih üstte
  const visibleExpenses = expenses
    .filter((expense) => filter === 'Tümü' || expense.category === filter)
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <main className="mx-auto grid max-w-5xl gap-6 px-4 py-6 md:grid-cols-[320px_1fr]">
      <aside className="md:sticky md:top-6 md:self-start">
        <ExpenseForm
          key={editingExpense?.id ?? 'new'}
          editingExpense={editingExpense}
          onSubmit={editingExpense ? updateExpense : addExpense}
          onCancelEdit={() => setEditingExpense(null)}
        />
      </aside>

      <section className="space-y-4">
        <Summary expenses={expenses} />

        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Harcamalar</h2>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as Category | 'Tümü')}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
          >
            <option value="Tümü">Tüm kategoriler</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <ExpenseList
          expenses={visibleExpenses}
          editingId={editingExpense?.id ?? null}
          onEdit={startEditing}
          onDelete={deleteExpense}
        />
      </section>
    </main>
  )
}

export default HomePage