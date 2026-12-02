import React from 'react'
import { Check, Copy } from 'lucide-react'

export default function DraftCard({
  title,
  subtitle,
  fields,
  values,
  onFieldChange,
  onCopy,
  isCopied,
}) {
  const needsReviewCount = fields.reduce((acc, f) => {
    const matches = (values[f.key] || '').match(/\[확인 필요/g)
    return acc + (matches ? matches.length : 0)
  }, 0)

  return (
    <article className="bg-white border border-stone-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="px-5 py-3.5 bg-stone-50/80 border-b border-stone-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h3 className="text-base font-bold text-stone-900">{title}</h3>
          {subtitle && (
            <span className="text-xs text-stone-500 font-medium">{subtitle}</span>
          )}
          {needsReviewCount > 0 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800 border border-amber-200">
              확인 필요 {needsReviewCount}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onCopy}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors shrink-0 ${
            isCopied
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
          }`}
        >
          {isCopied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              복사됨
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              복사하기
            </>
          )}
        </button>
      </div>

      <div className="p-5 space-y-4">
        {fields.map((field) => {
          const val = values[field.key] || ''
          const hasReviewTag = val.includes('[확인 필요')

          return (
            <div key={field.key}>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor={`${title}-${field.key}`}
                  className="text-xs font-bold text-stone-700"
                >
                  {field.label}
                </label>
                {hasReviewTag && (
                  <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded px-1.5 py-0.5">
                    [확인 필요] 포함
                  </span>
                )}
              </div>
              <textarea
                id={`${title}-${field.key}`}
                rows={field.rows || 2}
                value={val}
                onChange={(e) => onFieldChange(field.key, e.target.value)}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 focus:outline-none focus:ring-2 transition resize-y custom-scrollbar ${
                  hasReviewTag
                    ? 'border-amber-300 bg-amber-50/30 focus:ring-amber-500/20 focus:border-amber-500'
                    : 'border-stone-200 bg-stone-50/40 focus:bg-white focus:ring-sage-600/20 focus:border-sage-600'
                }`}
              />
            </div>
          )
        })}
      </div>
    </article>
  )
}
