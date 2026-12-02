const DB_NAME = 'childcare-draft-db'
const DB_VERSION = 1
const STORE_NAME = 'records'

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('이 브라우저는 IndexedDB를 지원하지 않습니다.'))
      return
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = (event) => {
      const db = event.target.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' })
        store.createIndex('updatedAt', 'updatedAt', { unique: false })
        store.createIndex('date', 'date', { unique: false })
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error || new Error('IndexedDB 열기에 실패했습니다.'))
  })
}

export async function saveRecord(record) {
  const db = await openDatabase()
  const now = new Date().toISOString()
  const item = {
    ...record,
    id: record.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: record.createdAt || now,
    updatedAt: now,
  }

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)
    store.put(item)

    tx.oncomplete = () => {
      db.close()
      resolve(item)
    }
    tx.onerror = () => {
      db.close()
      reject(tx.error || new Error('기록 저장에 실패했습니다.'))
    }
  })
}

export async function getAllRecords() {
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')
    const store = tx.objectStore(STORE_NAME)
    const request = store.getAll()

    request.onsuccess = () => {
      const items = Array.isArray(request.result) ? request.result : []
      items.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
      db.close()
      resolve(items)
    }
    request.onerror = () => {
      db.close()
      reject(request.error || new Error('저장된 기록 조회에 실패했습니다.'))
    }
  })
}

export async function deleteRecord(id) {
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)
    store.delete(id)

    tx.oncomplete = () => {
      db.close()
      resolve()
    }
    tx.onerror = () => {
      db.close()
      reject(tx.error || new Error('기록 삭제에 실패했습니다.'))
    }
  })
}

export async function clearAllRecords() {
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)
    store.clear()

    tx.oncomplete = () => {
      db.close()
      resolve()
    }
    tx.onerror = () => {
      db.close()
      reject(tx.error || new Error('전체 삭제에 실패했습니다.'))
    }
  })
}
