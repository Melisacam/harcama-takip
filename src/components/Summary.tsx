import type { Category, Expense } from '../interfaces/Expense'
import { formatMoney } from '../utils/format'

interface SummaryProps {
  expenses: Expense[]
}

function Summary({ expenses }: SummaryProps) {
  // Toplam tutar
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  // Kategori bazında toplamlar: { Market: 850, Fatura: 420, ... }
  const totalsByCategory: Partial<Record<Category, number>> = {}
  for (const expense of expenses) {
    totalsByCategory[expense.category] =
      (totalsByCategory[expense.category] ?? 0) + expense.amount
  }

  // En çok harcanan kategoriyi bul
  let topCategory = '-'
  let topAmount = 0
  for (const [category, amount] of Object.entries(totalsByCategory)) {
    if (amount > topAmount) {
      topCategory = category
      topAmount = amount
    }
  }

  const cards = [
    { label: 'Toplam harcama', value: formatMoney(total) },
    { label: 'Kayıt sayısı', value: String(expenses.length) },
    { label: 'En çok harcanan', value: topCategory },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {cards.map((card, index) => (
        <div
          key={card.label}
          className={`rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 ${
            index === 0 ? 'col-span-2 sm:col-span-1' : ''
          }`}
        >
          <p className="text-xs text-slate-500">{card.label}</p>
          <p className="mt-1 truncate text-base font-bold text-slate-900 sm:text-xl">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  )
}

export default Summary