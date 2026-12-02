export const PRIVACY_NOTICE =
  '아동 실명 대신 가명·이니셜을 입력하고, 민감한 개인정보는 입력하지 마세요. 입력 내용은 외부 DB에 영구 저장하지 않습니다.'

export const SAMPLE_INPUT = {
  date: '2026-12-02',
  ageClass: '만 3세 / 새싹반',
  childId: 'ㅇㅅㅇ',
  activity: '자유놀이 - 블록 영역',
  memo: 'ㅇㅅㅇ 긴 블록 3개 연결해서 다리 만듦. 옆에 ㅈㅇㅇ가 와서 자기 차 지나가게 해달라고 함. 처음엔 고개 저음. 교사가 차가 지나갈 공간이 있을까 물으니 중간 블록 한 개 들어 올려 통로 만듦. ㅈㅇㅇ 차 지나가자 웃음.',
}

export function getTodayDateString() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function createInitialInput() {
  return {
    date: getTodayDateString(),
    ageClass: '',
    childId: '',
    activity: '',
    memo: '',
  }
}

export function validateMemoInput(input) {
  const memo = (input?.memo || '').trim()
  if (!memo) {
    return {
      valid: false,
      error: '현장 메모를 입력해 주세요.',
      warnings: [],
    }
  }

  const warnings = []
  const combined = `${input?.childId || ''} ${memo}`

  if (/01[016789]-?\d{3,4}-?\d{4}/.test(combined)) {
    warnings.push('전화번호로 보이는 숫자가 포함되어 있습니다. 개인정보는 삭제해 주세요.')
  }
  if (/\d{6}-?[1-4]\d{6}/.test(combined)) {
    warnings.push('주민등록번호 형식의 숫자가 포함되어 있습니다. 민감정보를 입력하지 마세요.')
  }

  return {
    valid: true,
    error: '',
    warnings,
  }
}

function splitMemoClauses(memo) {
  return memo
    .split(/\r?\n|(?<=[.!?])\s+|\.\s*/)
    .map((part) => part.replace(/[.!?]+$/g, '').trim())
    .filter(Boolean)
}

const EXACT_ENDING_MAP = [
  [/만듬$/, '만듦'],
  [/잠듬$/, '잠듦'],
  [/고개\s*저음$/, '고개를 저음'],
  [/고개\s*저었음$/, '고개를 저음'],
  [/고개\s*저었다$/, '고개를 저음'],
  [/고개를\s*저었음$/, '고개를 저음'],
  [/고개를\s*저었다$/, '고개를 저음'],
  [/웃었음$/, '웃음을 보임'],
  [/웃었다$/, '웃음을 보임'],
  [/웃었어요$/, '웃음을 보임'],
  [/웃음$/, '웃음을 보임'],
  [/울었음$/, '울음을 보임'],
  [/울었다$/, '울음을 보임'],
  [/울었어요$/, '울음을 보임'],
  [/울음$/, '울음을 보임'],
  [/만들었음$/, '만듦'],
  [/만들었다$/, '만듦'],
  [/만들었어요$/, '만듦'],
  [/잠들었음$/, '잠듦'],
  [/잠들었다$/, '잠듦'],
  [/잠들었어요$/, '잠듦'],
  [/보였음$/, '보임'],
  [/보였다$/, '보임'],
  [/보였어요$/, '보임'],
  [/놀았음$/, '놀이함'],
  [/놀았다$/, '놀이함'],
  [/놀았어요$/, '놀이함'],
  [/했음$/, '함'],
  [/했다$/, '함'],
  [/했어요$/, '함'],
  [/했습니다$/, '함'],
  [/해요$/, '함'],
  [/됐음$/, '됨'],
  [/됐다$/, '됨'],
  [/되었음$/, '됨'],
  [/되었다$/, '됨'],
  [/됐어요$/, '됨'],
  [/되었어요$/, '됨'],
  [/먹었음$/, '먹음'],
  [/먹었다$/, '먹음'],
  [/먹었어요$/, '먹음'],
  [/마셨음$/, '마심'],
  [/마셨다$/, '마심'],
  [/마셨어요$/, '마심'],
  [/앉았음$/, '앉음'],
  [/앉았다$/, '앉음'],
  [/앉았어요$/, '앉음'],
  [/갔음$/, '감'],
  [/갔다$/, '감'],
  [/갔어요$/, '감'],
  [/왔음$/, '옴'],
  [/왔다$/, '옴'],
  [/왔어요$/, '옴'],
  [/줬음$/, '줌'],
  [/줬다$/, '줌'],
  [/줬어요$/, '줌'],
  [/봤음$/, '봄'],
  [/봤다$/, '봄'],
  [/봤어요$/, '봄'],
  [/있었음$/, '있음'],
  [/있었다$/, '있음'],
  [/있었어요$/, '있음'],
  [/없었음$/, '없음'],
  [/없었다$/, '없음'],
  [/없었어요$/, '없음'],
  [/않았음$/, '않음'],
  [/않았다$/, '않음'],
  [/않았어요$/, '않음'],
  [/같았음$/, '같음'],
  [/같았다$/, '같음'],
  [/같았어요$/, '같음'],
]

const ALREADY_LOG_ENDING = /(함|됨|임|보임|만듦|잠듦|저음|먹음|마심|앉음|감|옴|줌|봄|씀|있음|없음|않음|같음|삼킴|돌림|뺏음|나타냄|지원함|관찰됨|확인됨|시도함|표현함|거부함|집중함|참여함|유지함|요청함|권유함|질문함|응답함|었음|았음|였음|했음|됐음)$/

const NOUN_TO_HAM_STEMS = /(집중|참여|거부|시도|표현|완성|반복|대답|질문|인사|정리|양보|공유|도전|탐색|대화|협동|포기|연습|활동|놀이|관찰)$/

function hasDoubleSsiotJongseong(char) {
  if (!char) return false
  const code = char.charCodeAt(0)
  if (code < 0xac00 || code > 0xd7a3) return false
  const jongseongIndex = (code - 0xac00) % 28
  return jongseongIndex === 20 // ㅆ
}

function normalizeClauseEnding(clause) {
  let text = clause.trim()

  for (const [pattern, replacement] of EXACT_ENDING_MAP) {
    if (pattern.test(text)) {
      return text.replace(pattern, replacement)
    }
  }

  if (ALREADY_LOG_ENDING.test(text)) {
    return text
  }

  if (/한다$/.test(text)) {
    return text.replace(/한다$/, '함')
  }
  if (/된다$/.test(text)) {
    return text.replace(/된다$/, '됨')
  }
  if (/있다$/.test(text)) {
    return text.replace(/있다$/, '있음')
  }
  if (/없다$/.test(text)) {
    return text.replace(/없다$/, '없음')
  }
  if (/보인다$/.test(text)) {
    return text.replace(/보인다$/, '보임')
  }

  // Handle general Korean past-tense endings like ~았다, ~었다, ~였다, ~았어요, ~었어요
  const pastMatch = text.match(/^(.*)([가-힣])(다|어요|아요|습니다)$/)
  if (pastMatch && hasDoubleSsiotJongseong(pastMatch[2])) {
    return `${pastMatch[1]}${pastMatch[2]}음`
  }

  if (/는다$/.test(text)) {
    return text.replace(/는다$/, '는 모습을 보임')
  }
  if (/다$/.test(text)) {
    return text.replace(/다$/, ' 모습을 보임')
  }
  if (NOUN_TO_HAM_STEMS.test(text)) {
    return `${text}함`
  }
  if (/요$/.test(text)) {
    return `${text.replace(/요$/, '')} (모습을 보임)`
  }

  return `${text} 모습을 보임`
}

function attachChildSubject(clause, childId) {
  if (!childId) return clause
  const trimmedChild = childId.trim()
  if (!trimmedChild) return clause

  if (clause.startsWith(`${trimmedChild} `)) {
    const rest = clause.slice(trimmedChild.length).trim()
    return `${trimmedChild} 아동은 ${rest}`
  }

  return clause
}

function extractMentionedPeers(memo, childId) {
  const normalizedChild = (childId || '').trim()
  // Detect Korean initial pseudonyms (e.g., ㅈㅇㅇ, ㄱㅁㅅ) or masked names (e.g., 김OO, 박ㅇㅇ)
  const matches = memo.match(/[ㄱ-ㅎ]{2,4}|[가-힣][O○ㅇ]{1,2}/g) || []
  const unique = [...new Set(matches)].filter((token) => token !== normalizedChild)
  return unique
}

function detectSignals(clauses, memo, peers) {
  const teacherPattern = /(교사|선생님|담임)/
  const peerWordPattern = /(친구|또래|동생|형|언니|오빠|누나)/
  const timePattern = /(\d{1,2}\s*시|\d{1,2}:\d{2}|오전|오후|아침|점심|낮잠|간식|등원|하원)/

  const teacherClauses = clauses.filter((c) => teacherPattern.test(c))
  const hasPeerInteraction = peers.length > 0 || peerWordPattern.test(memo)
  const hasTimeMention = timePattern.test(memo)

  return {
    teacherClauses,
    hasTeacherIntervention: teacherClauses.length > 0,
    hasPeerInteraction,
    hasTimeMention,
  }
}

export function generateDrafts(input) {
  const date = (input?.date || '').trim()
  const ageClass = (input?.ageClass || '').trim()
  const childId = (input?.childId || '').trim()
  const activity = (input?.activity || '').trim()
  const memo = (input?.memo || '').trim()

  const clauses = splitMemoClauses(memo)
  const normalizedClauses = clauses.map((clause, index) => {
    const withSubject = index === 0 ? attachChildSubject(clause, childId) : clause
    const normalized = normalizeClauseEnding(withSubject)
    return normalized.endsWith('.') ? normalized : `${normalized}.`
  })

  const peers = extractMentionedPeers(memo, childId)
  const signals = detectSignals(clauses, memo, peers)

  const dateText = date || '[확인 필요: 날짜]'
  const ageClassText = ageClass || '[확인 필요: 연령/반]'
  const childText = childId || '[확인 필요: 아동 가명·이니셜]'
  const activityText = activity || '[확인 필요: 활동/일과명]'
  const timeSuffix = signals.hasTimeMention ? '' : ' [확인 필요: 구체적 관찰 시간]'

  // 1. 관찰기록 초안
  const obsTimeActivity = `${dateText} / ${activityText}${timeSuffix}`
  const obsTarget =
    peers.length > 0
      ? `${childText} (${ageClassText}) · 메모 내 언급 또래: ${peers.join(', ')}`
      : `${childText} (${ageClassText})`
  const obsContent = normalizedClauses.join(' ')

  const obsInterpParts = []
  if (signals.hasTeacherIntervention) {
    obsInterpParts.push(
      '교사의 개입(발문·안내 등) 이후 아동의 행동 전환 및 반응이 관찰됨.'
    )
  }
  if (signals.hasPeerInteraction) {
    obsInterpParts.push(
      '또래와 관련된 상황에서의 상호작용 및 반응 양상이 나타남.'
    )
  }
  if (!signals.hasTeacherIntervention && !signals.hasPeerInteraction) {
    obsInterpParts.push(
      '메모에 기록된 객관적 행동 외 아동의 내적 의도나 배경은 단정하기 어려우며 교사의 맥락 확인이 필요함.'
    )
  }
  obsInterpParts.push(
    '[확인 필요] 관찰 내용에 대한 발달적 해석 및 향후 연계 지원(놀잇감·환경·개별 상호작용) 방안 작성 필요.'
  )

  const observation = {
    timeActivity: obsTimeActivity,
    target: obsTarget,
    content: obsContent,
    interpretationAndSupport: obsInterpParts.join(' '),
  }

  // 2. 보육일지 초안
  const childPrefix = childId ? `${childId} 아동` : '[확인 필요: 대상 아동]'
  const logMainActivity = signals.hasTeacherIntervention
    ? `${dateText} ${ageClassText} '${activityText}' 일과(활동)를 진행함. ${childPrefix} 관련 활동 흐름 중 교사의 개입과 지원이 이루어짐. [확인 필요: 당일 전체 일과 운영 및 기타 영역·전체 영유아 참여 내용]`
    : `${dateText} ${ageClassText} '${activityText}' 일과(활동)를 진행함. ${childPrefix} 중심으로 관찰된 내용이 기록됨. [확인 필요: 교사의 활동 지원 내용 및 전체 영유아 참여 현황]`

  const logReactions = `${normalizedClauses.join(' ')} [확인 필요: 그 외 영유아 반응 및 건강·안전·급간식 특이사항]`

  const logEvaluation = signals.hasTeacherIntervention
    ? '활동 중 교사의 발문·지원이 아동의 반응 변화와 함께 확인됨. [확인 필요] 당일 활동 목표 달성 평가 및 내일 연계 활동·환경 지원 방향 구체화 필요(예: ~지원함).'
    : '[확인 필요] 관찰된 아동 반응을 바탕으로 한 교사 평가 및 내일 연계 활동·개별 지원 방향 작성 필요(예: ~지원함).'

  const dailyLog = {
    mainActivity: logMainActivity,
    childReactions: logReactions,
    evaluationAndNextPlan: logEvaluation,
  }

  return {
    observation,
    dailyLog,
  }
}

export function formatObservationDraft(obs) {
  if (!obs) return ''
  return [
    '[관찰기록 초안]',
    `- 일시/활동: ${obs.timeActivity}`,
    `- 대상(가명): ${obs.target}`,
    `- 관찰 내용(객관적 행동): ${obs.content}`,
    `- 해석 및 연계 지원: ${obs.interpretationAndSupport}`,
  ].join('\n')
}

export function formatDailyLogDraft(log) {
  if (!log) return ''
  return [
    '[보육일지 초안]',
    `- 주요 일과 및 활동 진행: ${log.mainActivity}`,
    `- 아동 반응 및 특이사항: ${log.childReactions}`,
    `- 교사 평가 및 내일 지원 방향: ${log.evaluationAndNextPlan}`,
  ].join('\n')
}

export function formatAllDrafts(drafts) {
  if (!drafts) return ''
  return [
    formatObservationDraft(drafts.observation),
    '',
    '----------------------------------------',
    '',
    formatDailyLogDraft(drafts.dailyLog),
  ].join('\n')
}

export function countReviewTags(drafts) {
  if (!drafts) return 0
  const allText = [
    ...Object.values(drafts.observation || {}),
    ...Object.values(drafts.dailyLog || {}),
  ].join(' ')
  const matches = allText.match(/\[확인 필요/g)
  return matches ? matches.length : 0
}
