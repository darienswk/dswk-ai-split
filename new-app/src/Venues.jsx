import { useState } from 'react'
import Couple from './Couple'
import { linkLabel, parseLink } from './links'

function VenueForm({ venue, onSave, onClose }) {
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function submit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name').trim()
    if (!name) return setError('Enter a venue name.')

    const lines = form.get('links').split(/\s+/).filter(Boolean)
    const invalid = lines.find((line) => !parseLink(line))
    if (invalid) return setError(`"${invalid}" is not a valid link.`)

    setError('')
    setSaving(true)
    const saved = await onSave({
      name,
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
        <input name="name" defaultValue={venue?.name} required autoFocus />
      </label>
      <label>
        Links (one per line)
        <textarea name="links" rows="3" defaultValue={venue?.links?.join('\n')} />
      </label>
      <label>
        Notes
        <textarea name="notes" rows="4" defaultValue={venue?.notes} />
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

function Venue({ venue, onEdit, onRemove }) {
  return (
    <article className="card">
      <h3>{venue.name}</h3>
      {venue.links?.length > 0 && (
        <ul className="links">
          {venue.links.map((link) => (
            <li key={link}>
              <a href={link} title={link} target="_blank" rel="noopener noreferrer">
                {linkLabel(link)}
              </a>
            </li>
          ))}
        </ul>
      )}
      {venue.notes && <p className="notes">{venue.notes}</p>}
      <div className="actions">
        <button type="button" aria-label={`Edit ${venue.name}`} onClick={onEdit}>
          Edit
        </button>
        <button type="button" aria-label={`Delete ${venue.name}`} onClick={onRemove}>
          Delete
        </button>
      </div>
    </article>
  )
}

export default function Venues({ venues, onAdd, onUpdate, onRemove }) {
  // null, 'new', or the id of the venue being edited
  const [editing, setEditing] = useState(null)
  const close = () => setEditing(null)

  const list = Object.entries(venues)
    .map(([id, venue]) => ({ id, ...venue }))
    .sort((a, b) => a.createdAt - b.createdAt)

  function remove(venue) {
    if (window.confirm(`Delete ${venue.name}?`)) onRemove(venue.id)
  }

  return (
    <>
      <a className="back" href="#/">← Home</a>
      <div className="title">
        <h2>Venues</h2>
        {editing !== 'new' && (
          <button type="button" className="primary" onClick={() => setEditing('new')}>
            Add venue
          </button>
        )}
      </div>

      {editing === 'new' && <VenueForm onSave={onAdd} onClose={close} />}
      {list.length === 0 && editing !== 'new' && (
        <div className="hero empty">
          <Couple />
          <p>No venues yet. Let’s find somewhere lovely!</p>
        </div>
      )}

      {list.map((venue) =>
        editing === venue.id ? (
          <VenueForm
            key={venue.id}
            venue={venue}
            onSave={(changes) => onUpdate(venue.id, changes)}
            onClose={close}
          />
        ) : (
          <Venue
            key={venue.id}
            venue={venue}
            onEdit={() => setEditing(venue.id)}
            onRemove={() => remove(venue)}
          />
        ),
      )}
    </>
  )
}
