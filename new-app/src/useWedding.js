import { useEffect, useState } from 'react'
import { deleteField, doc, onSnapshot, setDoc } from 'firebase/firestore'
import { db } from './firebase'

// Wedding data lives in a `wedding` field on users/{uid}, the document the original app
// keeps trips and itineraries in. Every write must merge so those fields are preserved.
// Lists (such as venues) are maps keyed by id, so each write only touches the item that changed.
export function useWedding(uid) {
  const [wedding, setWedding] = useState(null)
  const [error, setError] = useState('')

  useEffect(
    () =>
      onSnapshot(
        doc(db, 'users', uid),
        (snap) => setWedding(snap.data()?.wedding ?? {}),
        (e) => {
          console.error('Failed to load wedding:', e)
          setError('Could not load your wedding. Please refresh and try again.')
        },
      ),
    [uid],
  )

  // Resolves to whether the change was saved
  async function save(changes) {
    setError('')
    try {
      await setDoc(doc(db, 'users', uid), { wedding: changes }, { merge: true })
      return true
    } catch (e) {
      console.error('Failed to save wedding:', e)
      setError('Could not save your change. Please try again.')
      return false
    }
  }

  return {
    wedding,
    error,
    addItem: (list, item) =>
      save({ [list]: { [crypto.randomUUID()]: { ...item, createdAt: Date.now() } } }),
    updateItem: (list, id, changes) => save({ [list]: { [id]: changes } }),
    removeItem: (list, id) => save({ [list]: { [id]: deleteField() } }),
  }
}
