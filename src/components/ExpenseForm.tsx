import { useState } from 'react'
import type { FormEvent } from 'react'
import { CATEGORIES } from '../interfaces/Expense'
import type { Category, Expense, ExpenseFormData } from '../interfaces/Expense'
import { today } from '../utils/format'

interface ExpenseFormProps {
  editingExpense: Expense | null // null ise "ekleme" modu
  onSubmit: (data: ExpenseFormData) => void
  onCancelEdit: () => void
}

function ExpenseForm({ editingExpense, onSubmit, onCancelEdit }: ExpenseFormProps) {
  const isEditing = editingExpense !== null

  // Form alanlarının değerleri
  const [title, setTitle] = useState(editingExpense?.title ?? '')
  const [amount, setAmount] = useState(editingExpense ? String(editingExpense.amount) : '')
  const [category, setCategory] = useState<Category>(editingExpense?.category ?? 'Market')
  const [date, setDate] = useState(editingExpense?.date ?? today())
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault() // Sayfa yenilenmesin

    const amountNumber = Number(amount)

    if (title.trim() === '') {
      setError('Lütfen harcama adını yaz.')
      return
    }
    if (!amountNumber || amountNumber <= 0) {
      setError('Tutar 0’dan büyük olmalı.')
      return
    }

    onSubmit({ title: title.trim(), amount: amountNumber, category, date })

    // Ekledikten sonra formu temizle
    if (!isEditing) {
      setTitle('')
      setAmount('')
      setError('')
    }
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none'

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-4 rounded-xl bg-white p-5 shadow-sm ring-1 ${
        isEditing ? 'ring-2 ring-amber-400' : 'ring-slate-200'
      }`}
    >
      <h2 className="text-lg font-semibold">
        {isEditing ? 'Harcamayı Güncelle' : 'Yeni Harcama Ekle'}
      </h2>

      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          Harcama adı
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="ör. Haftalık market"
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="amount" className="mb-1 block text-sm font-medium">
            Tutar (₺)
          </label>
          <input
            id="amount"
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0,00"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="date" className="mb-1 block text-sm font-medium">
            Tarih
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="category" className="mb-1 block text-sm font-medium">
          Kategori
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value as Category)}
          className={inputClass}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="text-sm text-rose-600">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold text-white ${
            isEditing ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {isEditing ? 'Güncelle' : 'Ekle'}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50"
          >
            Vazgeç
          </button>
        )}
      </div>
    </form>
  )
}

export default ExpenseForm