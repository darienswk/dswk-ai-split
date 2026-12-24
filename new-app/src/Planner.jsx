import { useSyncExternalStore } from 'react'
import EntryList from './EntryList'
import { FEATURES } from './features'
import Home from './Home'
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

  const feature = FEATURES.find(({ key }) => hash === `#/${key}`)

  return (
    <>
      {error && <p role="alert">{error}</p>}
      {feature ? (
        <EntryList
          key={feature.key}
          feature={feature}
          entries={wedding[feature.key] ?? {}}
          onAdd={(entry) => addItem(feature.key, entry)}
          onUpdate={(id, changes) => updateItem(feature.key, id, changes)}
          onRemove={(id) => removeItem(feature.key, id)}
        />
      ) : (
        <Home />
      )}
    </>
  )
}
