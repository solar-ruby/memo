import React from 'react'
import { Check, ClipboardCopy, FileText, RotateCcw, Save } from 'lucide-react'
import DraftCard from './DraftCard'
import { countReviewTags } from '../utils/draftGenerator'

const OBSERVATION_FIELDS = [
  { key: 'timeActivity', label: '일시/활동', rows: 1 },
  { key: 'target', label: '대상(가명)', rows: 1 },
  { key: 'content', label: '관찰 내용(객관적 행동)', rows: 4 },
  { key: 'interpretationAndSupport', label: '해석 및 연계 지원', rows: 3 },
]

const DAILY_LOG_FIELDS = [
  { key: 'mainActivity', label: '주요 일과 및 활동 진행', rows: 3 },
  { key: 'childReactions', label: '아동 반응 및 특이사항', rows: 3 },
  { key: 'evaluationAndNextPlan', label: '교사 평가 및 내일 지원 방향', rows: 3 },
]

export default function ResultPanel({
  drafts,
  onObservationChange,
  onDailyLogChange,
  onCopyObservation,
  onCopyDailyLog,
  onCopyAll,
  onSaveToDb,
  isSaving,
  hasActiveRecord,
  onReset,
  copiedTarget,
}) {
  const totalReviewCount = countReviewTags(drafts)

  return (
    <section aria-label="생성된 초안 결과 패널" className="flex flex-col gap-4">
      <div className="bg-white border border-stone-200 rounded-2xl shadow-sm px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h2 className="text-base font-bold text-stone-900">생성된 초안 (직접 수정 가능)</h2>
          {drafts && (
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                totalReviewCount > 0
                  ? 'bg-amber-50 text-amber-800 border-amber-200'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}
            >
              {totalReviewCount > 0
                ? `[확인 필요] ${totalReviewCount}건`
                : '검수 완료'}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSaveToDb}
            disabled={!drafts || isSaving}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              !drafts || isSaving
                ? 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed'
                : 'bg-sage-50 hover:bg-sage-100 text-sage-700 border-sage-200'
            }`}
          >
            <Save className="w-3.5 h-3.5" />
            {isSaving ? '저장 중...' : hasActiveRecord ? 'DB 업데이트' : 'DB에 저장'}
          </button>

          <button
            type="button"
            onClick={onCopyAll}
            disabled={!drafts}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
              !drafts
                ? 'bg-stone-100 text-stone-400 border-stone-200 cursor-not-allowed'
                : copiedTarget === 'all'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-sage-600 hover:bg-sage-700 text-white border-sage-600'
            }`}
          >
            {copiedTarget === 'all' ? (
              <>
                <Check className="w-3.5 h-3.5" />
                전체 복사됨
              </>
            ) : (
              <>
                <ClipboardCopy className="w-3.5 h-3.5" />
                전체 복사
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-stone-700 bg-white hover:bg-stone-100 border border-stone-300 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            초기화
          </button>
        </div>
      </div>

      {!drafts ? (
        <div className="bg-white border border-dashed border-stone-300 rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[380px]">
          <div className="w-12 h-12 rounded-2xl bg-sage-50 border border-sage-200 flex items-center justify-center text-sage-700 mb-3">
            <FileText className="w-6 h-6" />
          </div>
          <p className="text-sm font-semibold text-stone-800 mb-1">
            아직 생성된 초안이 없습니다
          </p>
          <p className="text-xs text-stone-500 max-w-sm leading-relaxed">
            좌측에 현장 메모를 입력하거나 <span className="font-semibold text-sage-700">[샘플 메모 채우기]</span>를 누른 뒤{' '}
            <span className="font-semibold text-stone-700">[초안 생성하기]</span>를 클릭하면 관찰기록 초안과 보육일지 초안이 생성됩니다.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <DraftCard
            title="관찰기록 초안"
            subtitle="객관적 행동 중심"
            fields={OBSERVATION_FIELDS}
            values={drafts.observation}
            onFieldChange={onObservationChange}
            onCopy={onCopyObservation}
            isCopied={copiedTarget === 'observation'}
          />

          <DraftCard
            title="보육일지 초안"
            subtitle="일과·반응·지원 방향"
            fields={DAILY_LOG_FIELDS}
            values={drafts.dailyLog}
            onFieldChange={onDailyLogChange}
            onCopy={onCopyDailyLog}
            isCopied={copiedTarget === 'dailyLog'}
          />
        </div>
      )}
    </section>
  )
}
