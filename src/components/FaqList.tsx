import type { FaqItem } from '../config/faqs'

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.question} className="rounded-xl border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer font-semibold text-navy">{item.question}</summary>
          <p className="mt-3 leading-7 text-slate">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}
