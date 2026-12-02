import React, { useState } from 'react'
import { Database, FolderOpen, Search, Trash2 } from 'lucide-react'

function formatTimestamp(isoString) {
  if (!isoString) return ''
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return ''
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const mins = String(date.getMinutes()).padStart(2, '0')
  return `${month}/${day} ${hours}:${mins}`
}

export default function SavedRecordsPanel({
  records,
  activeRecordId,
  onLoadRecord,
  onDeleteRecord,
  onClearAll,
  dbError,
}) {
  const [query, setQuery] = useState('')
  const [confirmClear, setConfirmClear] = useState(false)

  const filtered = records.filter((item) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    const haystack = [
      item.date,
      item.ageClass,
      item.childId,
      item.activity,
      item.memo,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })

  return (
    <section
      aria-label="브라우저 DB 저장 기록함"
      className="bg-white border border-stone-200 rounded-2xl shadow-sm p-5 sm:p-6 flex flex-col gap-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sage-50 border border-sage-200 flex items-center justify-center text-sage-700">
            <Database className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-stone-900">저장된 기록 (브라우저 DB)</h2>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-sage-50 text-sage-700 border border-sage-200">
                {records.length}건
              </span>
            </div>
            <p className="text-xs text-stone-500">
              이 기기의 IndexedDB에만 보관되며 외부 서버로 전송되지 않습니다.
            </p>
          </div>
        </div>

        {records.length > 0 && (
          <div className="flex items-center gap-2">
            {confirmClear ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll()
                    setConfirmClear(false)
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white transition"
                >
                  전체 삭제 확인
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-stone-100 hover:bg-stone-200 text-stone-700 transition"
                >
                  취소
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-stone-600 hover:text-rose-700 hover:bg-rose-50 border border-stone-200 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                전체 삭제
              </button>
            )}
          </div>
        )}
      </div>

      {dbError && (
        <p role="alert" className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
          {dbError}
        </p>
      )}

      {records.length > 0 && (
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="날짜, 반, 가명·이니셜, 활동명으로 검색"
            className="w-full rounded-xl border border-stone-200 bg-stone-50/70 pl-9 pr-3 py-2 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sage-600/20 focus:border-sage-600 transition"
          />
        </div>
      )}

      {records.length === 0 ? (
        <div className="rounded-xl border border-dashed border-stone-200 bg-stone-50/60 px-4 py-6 text-center text-xs text-stone-500">
          아직 저장된 기록이 없습니다. 초안을 생성한 뒤 상단의 <span className="font-semibold text-stone-700">[DB에 저장]</span> 버튼을 누르면 여기에 보관됩니다.
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-stone-200 bg-stone-50/60 px-4 py-5 text-center text-xs text-stone-500">
          검색 조건과 일치하는 저장 기록이 없습니다.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1 custom-scrollbar">
          {filtered.map((item) => {
            const isActive = item.id === activeRecordId
            return (
              <div
                key={item.id}
                className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition ${
                  isActive
                    ? 'border-sage-600 bg-sage-50/60'
                    : 'border-stone-200 bg-stone-50/40 hover:bg-stone-50'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-900 truncate">
                      {item.childId || '가명 미입력'} · {item.activity || '활동 미입력'}
                    </span>
                    <span className="text-[11px] text-stone-400 shrink-0">
                      {formatTimestamp(item.updatedAt)}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-500">
                    {item.date || '날짜 미입력'} · {item.ageClass || '연령/반 미입력'}
                  </p>
                  <p className="text-xs text-stone-700 line-clamp-2 leading-relaxed">
                    {item.memo}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-stone-200/60">
                  <button
                    type="button"
                    onClick={() => onLoadRecord(item)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white hover:bg-sage-50 text-sage-700 border border-stone-200 transition"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    불러오기
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteRecord(item.id)}
                    aria-label={`${item.childId || '기록'} 삭제`}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold bg-white hover:bg-rose-50 text-stone-500 hover:text-rose-700 border border-stone-200 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    삭제
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
