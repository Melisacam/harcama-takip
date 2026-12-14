import type { Expense } from '../interfaces/Expense'

const STORAGE_KEY = 'harcama-takip:expenses'

// Kayıtlı harcamaları okur
export function loadExpenses(): Expense[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? (JSON.parse(data) as Expense[]) : []
  } catch {
    return []
  }
}

// Harcama listesini kaydeder
export function saveExpenses(expenses: Expense[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
}