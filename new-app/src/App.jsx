import { useEffect, useState } from 'react'
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import Couple from './Couple'
import { auth } from './firebase'
import Planner from './Planner'

const CANCELLED = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request']

function App() {
  // undefined until Firebase has checked for an existing session
  const [user, setUser] = useState(undefined)
  const [error, setError] = useState('')

  useEffect(() => onAuthStateChanged(auth, setUser), [])

  async function signIn() {
    setError('')
    try {
      await signInWithPopup(auth, new GoogleAuthProvider())
    } catch (e) {
      if (CANCELLED.includes(e.code)) return
      console.error('Sign-in failed:', e)
      setError(`Could not sign in (${e.code}).`)
    }
  }

  return (
    <main>
      <header>
        <h1>
          Wedding Planner <span aria-hidden="true">♥</span>
        </h1>
        {user && (
          <button type="button" onClick={() => signOut(auth)}>
            Sign out
          </button>
        )}
      </header>

      {user === undefined && <p role="status">Loading…</p>}
      {user === null && (
        <section className="card hero">
          <Couple />
          <p>Sign in to plan your wedding.</p>
          <button type="button" className="primary" onClick={signIn}>
            Sign in with Google
          </button>
          {error && <p role="alert">{error}</p>}
        </section>
      )}
      {user && <Planner key={user.uid} uid={user.uid} />}
    </main>
  )
}

export default App
