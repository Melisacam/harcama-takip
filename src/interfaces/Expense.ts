// Uygulamadaki kategoriler
export const CATEGORIES = [
  'Market',
  'Ulaşım',
  'Fatura',
  'Yemek',
  'Eğlence',
  'Eğitim',
  'Sağlık',
  'Diğer',
] as const

// Category = 'Market' | 'Ulaşım' | ... (sadece bu değerlerden biri olabilir)
export type Category = (typeof CATEGORIES)[number]

// Tek bir harcamanın yapısı
export interface Expense {
  id: string
  title: string
  amount: number
  category: Category
  date: string
}

// Formdan gelen veri: id'yi kaydederken biz veriyoruz
export type ExpenseFormData = Omit<Expense, 'id'>