import React, { useEffect, useRef, useState } from 'react'
import { BookOpenCheck } from 'lucide-react'
import PrivacyBanner from './components/PrivacyBanner'
import MemoInputPanel from './components/MemoInputPanel'
import ResultPanel from './components/ResultPanel'
import SavedRecordsPanel from './components/SavedRecordsPanel'
import {
  SAMPLE_INPUT,
  createInitialInput,
  formatAllDrafts,
  formatDailyLogDraft,
  formatObservationDraft,
  generateDrafts,
  validateMemoInput,
} from './utils/draftGenerator'
import {
  clearAllRecords,
  deleteRecord,
  getAllRecords,
  saveRecord,
} from './utils/indexedDbStorage'

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text)
    return
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.style.position = 'fixed'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

export default function App() {
  const [form, setForm] = useState(() => createInitialInput())
  const [drafts, setDrafts] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [warnings, setWarnings] = useState([])
  const [copiedTarget, setCopiedTarget] = useState('')
  const [toastMessage, setToastMessage] = useState('')

  const [savedRecords, setSavedRecords] = useState([])
  const [activeRecordId, setActiveRecordId] = useState(null)
  const [activeRecordCreatedAt, setActiveRecordCreatedAt] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [dbError, setDbError] = useState('')

  const copyTimerRef = useRef(null)
  const toastTimerRef = useRef(null)

  useEffect(() => {
    let mounted = true
    getAllRecords()
      .then((items) => {
        if (mounted) {
          setSavedRecords(items)
          setDbError('')
        }
      })
      .catch((err) => {
        if (mounted) {
          setDbError(err?.message || '저장된 기록을 불러오는 중 오류가 발생했습니다.')
        }
      })

    return () => {
      mounted = false
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const showToast = (msg) => {
    setToastMessage(msg)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('')
    }, 2400)
  }

  const markCopied = (target, label) => {
    setCopiedTarget(target)
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    copyTimerRef.current = setTimeout(() => {
      setCopiedTarget('')
    }, 2000)
    showToast(`${label}가 클립보드에 복사되었습니다.`)
  }

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (field === 'memo' && errorMessage && value.trim()) {
      setErrorMessage('')
    }
  }

  const handleFillSample = () => {
    setForm({ ...SAMPLE_INPUT })
    setActiveRecordId(null)
    setActiveRecordCreatedAt(null)
    setErrorMessage('')
    setWarnings([])
    showToast('샘플 메모를 입력했습니다. [초안 생성하기]를 눌러 확인해 보세요.')
  }

  const handleGenerate = () => {
    const validation = validateMemoInput(form)
    if (!validation.valid) {
      setErrorMessage(validation.error)
      setWarnings([])
      return
    }

    setErrorMessage('')
    setWarnings(validation.warnings)
    const generated = generateDrafts(form)
    setDrafts(generated)
    setCopiedTarget('')
    showToast('관찰기록 및 보육일지 초안을 생성했습니다.')
  }

  const handleObservationChange = (key, value) => {
    setDrafts((prev) =>
      prev
        ? { ...prev, observation: { ...prev.observation, [key]: value } }
        : prev
    )
  }

  const handleDailyLogChange = (key, value) => {
    setDrafts((prev) =>
      prev
        ? { ...prev, dailyLog: { ...prev.dailyLog, [key]: value } }
        : prev
    )
  }

  const handleCopyObservation = async () => {
    if (!drafts) return
    await copyTextToClipboard(formatObservationDraft(drafts.observation))
    markCopied('observation', '관찰기록 초안')
  }

  const handleCopyDailyLog = async () => {
    if (!drafts) return
    await copyTextToClipboard(formatDailyLogDraft(drafts.dailyLog))
    markCopied('dailyLog', '보육일지 초안')
  }

  const handleCopyAll = async () => {
    if (!drafts) return
    await copyTextToClipboard(formatAllDrafts(drafts))
    markCopied('all', '전체 초안')
  }

  const handleSaveToDb = async () => {
    if (!drafts || isSaving) return
    setIsSaving(true)
    setDbError('')
    try {
      const saved = await saveRecord({
        id: activeRecordId || undefined,
        createdAt: activeRecordCreatedAt || undefined,
        date: form.date,
        ageClass: form.ageClass,
        childId: form.childId,
        activity: form.activity,
        memo: form.memo,
        drafts,
      })
      const items = await getAllRecords()
      setSavedRecords(items)
      setActiveRecordId(saved.id)
      setActiveRecordCreatedAt(saved.createdAt)
      showToast(activeRecordId ? '저장된 기록을 업데이트했습니다.' : '브라우저 DB에 기록을 저장했습니다.')
    } catch (err) {
      setDbError(err?.message || '기록 저장 중 오류가 발생했습니다.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleLoadRecord = (record) => {
    setForm({
      date: record.date || '',
      ageClass: record.ageClass || '',
      childId: record.childId || '',
      activity: record.activity || '',
      memo: record.memo || '',
    })
    setDrafts(record.drafts || null)
    setActiveRecordId(record.id)
    setActiveRecordCreatedAt(record.createdAt || null)
    setErrorMessage('')
    setWarnings([])
    setCopiedTarget('')
    showToast('저장된 기록을 불러왔습니다.')
  }

  const handleDeleteRecord = async (id) => {
    setDbError('')
    try {
      await deleteRecord(id)
      const items = await getAllRecords()
      setSavedRecords(items)
      if (activeRecordId === id) {
        setActiveRecordId(null)
        setActiveRecordCreatedAt(null)
      }
      showToast('저장된 기록을 삭제했습니다.')
    } catch (err) {
      setDbError(err?.message || '기록 삭제 중 오류가 발생했습니다.')
    }
  }

  const handleClearAllRecords = async () => {
    setDbError('')
    try {
      await clearAllRecords()
      setSavedRecords([])
      setActiveRecordId(null)
      setActiveRecordCreatedAt(null)
      showToast('브라우저 DB의 모든 기록을 삭제했습니다.')
    } catch (err) {
      setDbError(err?.message || '전체 삭제 중 오류가 발생했습니다.')
    }
  }

  const handleReset = () => {
    setForm(createInitialInput())
    setDrafts(null)
    setActiveRecordId(null)
    setActiveRecordCreatedAt(null)
    setErrorMessage('')
    setWarnings([])
    setCopiedTarget('')
    showToast('입력 내용과 초안을 초기화했습니다.')
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col">
      <header className="bg-white border-b border-stone-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sage-600 text-white flex items-center justify-center shadow-sm">
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-stone-900 tracking-tight">
                보육교사 현장 메모 초안 도우미
              </h1>
              <p className="text-xs text-stone-500">
                짧은 현장 메모를 관찰기록·보육일지 초안으로 빠르게 정리하고 보관·복사하세요
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-stone-100 text-stone-600 border border-stone-200">
            IndexedDB 로컬 저장
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5">
        <PrivacyBanner />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5">
            <MemoInputPanel
              form={form}
              onChange={handleFormChange}
              onFillSample={handleFillSample}
              onGenerate={handleGenerate}
              errorMessage={errorMessage}
              warnings={warnings}
            />
          </div>

          <div className="lg:col-span-7">
            <ResultPanel
              drafts={drafts}
              onObservationChange={handleObservationChange}
              onDailyLogChange={handleDailyLogChange}
              onCopyObservation={handleCopyObservation}
              onCopyDailyLog={handleCopyDailyLog}
              onCopyAll={handleCopyAll}
              onSaveToDb={handleSaveToDb}
              isSaving={isSaving}
              hasActiveRecord={Boolean(activeRecordId)}
              onReset={handleReset}
              copiedTarget={copiedTarget}
            />
          </div>
        </div>

        <SavedRecordsPanel
          records={savedRecords}
          activeRecordId={activeRecordId}
          onLoadRecord={handleLoadRecord}
          onDeleteRecord={handleDeleteRecord}
          onClearAll={handleClearAllRecords}
          dbError={dbError}
        />
      </main>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-30 bg-stone-900 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  )
}
