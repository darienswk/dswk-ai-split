import { useSyncExternalStore } from 'react'
import Home from './Home'
import Venues from './Venues'
import { useWedding } from './useWedding'

// Hash routes keep refresh and the back button working on GitHub Pages
function subscribe(onChange) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}
const useHash = () => useSyncExternalStore(subscribe, () => window.location.hash)

export default function Planner({ uid }) {
  const hash = useHash()
  const { wedding, error, addItem, updateItem, removeItem } = useWedding(uid)

  if (!wedding) return <p role={error ? 'alert' : 'status'}>{error || 'Loading…'}</p>

  return (
    <>
      {error && <p role="alert">{error}</p>}
      {hash === '#/venues' ? (
        <Venues
          venues={wedding.venues ?? {}}
          onAdd={(venue) => addItem('venues', venue)}
          onUpdate={(id, changes) => updateItem('venues', id, changes)}
          onRemove={(id) => removeItem('venues', id)}
        />
      ) : (
        <Home />
      )}
    </>
  )
}
