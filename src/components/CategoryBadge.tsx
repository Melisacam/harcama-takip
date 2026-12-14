import type { Category } from '../interfaces/Expense'

// Her kategoriye bir renk
const CATEGORY_COLORS: Record<Category, string> = {
  Market: 'bg-emerald-100 text-emerald-700',
  Ulaşım: 'bg-sky-100 text-sky-700',
  Fatura: 'bg-amber-100 text-amber-800',
  Yemek: 'bg-orange-100 text-orange-700',
  Eğlence: 'bg-pink-100 text-pink-700',
  Eğitim: 'bg-violet-100 text-violet-700',
  Sağlık: 'bg-rose-100 text-rose-700',
  Diğer: 'bg-slate-200 text-slate-700',
}

interface CategoryBadgeProps {
  category: Category
}

function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_COLORS[category]}`}
    >
      {category}
    </span>
  )
}

export default CategoryBadge