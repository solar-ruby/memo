import React from 'react'
import { AlertCircle, AlertTriangle, FileEdit, Sparkles, Wand2 } from 'lucide-react'

export default function MemoInputPanel({
  form,
  onChange,
  onFillSample,
  onGenerate,
  errorMessage,
  warnings,
}) {
  const handleField = (field) => (e) => {
    onChange(field, e.target.value)
  }

  return (
    <section
      aria-label="현장 메모 입력 패널"
      className="bg-white border border-stone-200 rounded-2xl shadow-sm p-5 sm:p-6 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-stone-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sage-50 border border-sage-200 flex items-center justify-center text-sage-700">
            <FileEdit className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-stone-900">현장 메모 입력</h2>
            <p className="text-xs text-stone-500">근무 중 남긴 짧은 메모를 입력해 주세요.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onFillSample}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-sage-700 bg-sage-50 hover:bg-sage-100 border border-sage-200 transition-colors"
        >
          <Wand2 className="w-3.5 h-3.5" />
          샘플 메모 채우기
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="input-date"
            className="block text-xs font-semibold text-stone-700 mb-1.5"
          >
            날짜
          </label>
          <input
            id="input-date"
            type="date"
            value={form.date}
            onChange={handleField('date')}
            className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-sage-600/20 focus:border-sage-600 transition"
          />
        </div>

        <div>
          <label
            htmlFor="input-age-class"
            className="block text-xs font-semibold text-stone-700 mb-1.5"
          >
            연령 / 반
          </label>
          <input
            id="input-age-class"
            type="text"
            value={form.ageClass}
            onChange={handleField('ageClass')}
            placeholder="예: 만 3세 / 새싹반"
            className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-sage-600/20 focus:border-sage-600 transition"
          />
        </div>

        <div>
          <label
            htmlFor="input-child-id"
            className="block text-xs font-semibold text-stone-700 mb-1.5"
          >
            아동 식별자 (가명·이니셜)
          </label>
          <input
            id="input-child-id"
            type="text"
            value={form.childId}
            onChange={handleField('childId')}
            placeholder="예: ㅇㅅㅇ (실명 입력 금지)"
            className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-sage-600/20 focus:border-sage-600 transition"
          />
        </div>

        <div>
          <label
            htmlFor="input-activity"
            className="block text-xs font-semibold text-stone-700 mb-1.5"
          >
            활동 / 일과명
          </label>
          <input
            id="input-activity"
            type="text"
            value={form.activity}
            onChange={handleField('activity')}
            placeholder="예: 자유놀이 - 블록 영역"
            className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-sage-600/20 focus:border-sage-600 transition"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="input-memo"
            className="block text-xs font-semibold text-stone-700"
          >
            현장 메모 <span className="text-rose-600">*</span>
          </label>
          <span className="text-xs text-stone-400">{form.memo.length}자</span>
        </div>
        <textarea
          id="input-memo"
          rows={7}
          value={form.memo}
          onChange={handleField('memo')}
          placeholder="관찰한 행동, 또래 반응, 교사의 질문이나 지원 내용을 짧게 적어 주세요.&#10;예) ㅇㅅㅇ 긴 블록 3개 연결해서 다리 만듦..."
          className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 leading-relaxed placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-sage-600/20 focus:border-sage-600 transition resize-y custom-scrollbar"
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-sm font-medium text-rose-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {warnings && warnings.length > 0 && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs font-medium text-amber-800"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            {warnings.map((w, idx) => (
              <p key={idx}>{w}</p>
            ))}
          </div>
        </div>
      )}

      <div className="pt-1">
        <button
          type="button"
          onClick={onGenerate}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sage-600 hover:bg-sage-700 active:scale-[0.99] text-white font-semibold text-sm px-4 py-3 shadow-sm transition"
        >
          <Sparkles className="w-4 h-4" />
          초안 생성하기
        </button>
      </div>

      <p className="text-[11px] text-stone-500 leading-relaxed bg-stone-50 border border-stone-200/70 rounded-xl px-3 py-2">
        메모에 없는 행동·대사·감정·가정사는 임의로 생성하지 않으며, 확인이 필요한 부분은{' '}
        <span className="font-semibold text-amber-700">[확인 필요]</span> 태그로 표시됩니다.
      </p>
    </section>
  )
}
