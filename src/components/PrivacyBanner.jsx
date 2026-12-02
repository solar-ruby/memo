import React from 'react'
import { ShieldCheck } from 'lucide-react'
import { PRIVACY_NOTICE } from '../utils/draftGenerator'

export default function PrivacyBanner() {
  return (
    <div
      role="status"
      className="bg-amber-50 border border-amber-200/90 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 shadow-sm"
    >
      <div className="flex items-start sm:items-center gap-2.5">
        <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
        <p className="text-sm text-amber-950 font-medium leading-snug">
          {PRIVACY_NOTICE}
        </p>
      </div>
      <span className="inline-flex items-center self-start sm:self-auto shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
        브라우저 DB(IndexedDB) · 외부 전송 없음
      </span>
    </div>
  )
}
