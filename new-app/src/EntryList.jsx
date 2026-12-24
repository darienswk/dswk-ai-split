import { useState } from 'react'
import Couple from './Couple'
import { linkLabel, parseLink } from './links'

function EntryForm({ feature, entry, onSave, onClose }) {
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function submit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name').trim()
    if (!name) return setError('Enter a name.')

    const lines = form.get('links').split(/\s+/).filter(Boolean)
    const invalid = lines.find((line) => !parseLink(line))
    if (invalid) return setError(`"${invalid}" is not a valid link.`)

    setError('')
    setSaving(true)
    const saved = await onSave({
      name,
      ...(feature.categories && { category: form.get('category') }),
      links: [...new Set(lines.map(parseLink))],
      notes: form.get('notes').trim(),
    })
    // On failure, stay open so nothing typed is lost
    if (saved) onClose()
    else setSaving(false)
  }

  return (
    <form className="card form" onSubmit={submit}>
      <label>
        Name
        <input name="name" defaultValue={entry?.name} required autoFocus />
      </label>
      {feature.categories && (
        <label>
          Category
          <select name="category" defaultValue={entry?.category ?? ''} required>
            <option value="" disabled>
              Choose a category
            </option>
            {feature.categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
      )}
      <label>
        Links (one per line)
        <textarea name="links" rows="3" defaultValue={entry?.links?.join('\n')} />
      </label>
      <label>
        Notes
        <textarea name="notes" rows="4" defaultValue={entry?.notes} />
      </label>
      {error && <p role="alert">{error}</p>}
      <div className="actions">
        <button type="submit" className="primary" disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </button>
        <button type="button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  )
}

function Entry({ entry, onEdit, onRemove }) {
  return (
    <article className="card">
      {entry.category && <p className="category">{entry.category}</p>}
      <h3>{entry.name}</h3>
      {entry.links?.length > 0 && (
        <ul className="links">
          {entry.links.map((link) => (
            <li key={link}>
              <a href={link} title={link} target="_blank" rel="noopener noreferrer">
                {linkLabel(link)}
              </a>
            </li>
          ))}
        </ul>
      )}
      {entry.notes && <p className="notes">{entry.notes}</p>}
      <div className="actions">
        <button type="button" aria-label={`Edit ${entry.name}`} onClick={onEdit}>
          Edit
        </button>
        <button type="button" aria-label={`Delete ${entry.name}`} onClick={onRemove}>
          Delete
        </button>
      </div>
    </article>
  )
}

export default function EntryList({ feature, entries, onAdd, onUpdate, onRemove }) {
  // null, 'new', or the id of the entry being edited
  const [editing, setEditing] = useState(null)
  const close = () => setEditing(null)

  const categoryOrder = (entry) => feature.categories?.indexOf(entry.category) ?? 0
  const list = Object.entries(entries)
    .map(([id, entry]) => ({ id, ...entry }))
    .sort((a, b) => categoryOrder(a) - categoryOrder(b) || a.createdAt - b.createdAt)

  function remove(entry) {
    if (window.confirm(`Delete ${entry.name}?`)) onRemove(entry.id)
  }

  return (
    <>
      <a className="back" href="#/">← Home</a>
      <div className="title">
        <h2>{feature.name}</h2>
        {editing !== 'new' && (
          <button type="button" className="primary" onClick={() => setEditing('new')}>
            Add {feature.singular}
          </button>
        )}
      </div>

      {editing === 'new' && <EntryForm feature={feature} onSave={onAdd} onClose={close} />}
      {list.length === 0 && editing !== 'new' && (
        <div className="hero empty">
          <Couple />
          <p>{feature.empty}</p>
        </div>
      )}

      {list.map((entry) =>
        editing === entry.id ? (
          <EntryForm
            key={entry.id}
            feature={feature}
            entry={entry}
            onSave={(changes) => onUpdate(entry.id, changes)}
            onClose={close}
          />
        ) : (
          <Entry
            key={entry.id}
            entry={entry}
            onEdit={() => setEditing(entry.id)}
            onRemove={() => remove(entry)}
          />
        ),
      )}
    </>
  )
}
