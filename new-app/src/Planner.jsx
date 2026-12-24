import { useWedding } from './useWedding'

const toList = (items = {}) =>
  Object.entries(items)
    .map(([id, item]) => ({ id, ...item }))
    .sort((a, b) => a.createdAt - b.createdAt)

function countdown(date) {
  if (!date) return 'Set a date to start the countdown.'
  const [year, month, day] = date.split('-').map(Number)
  const now = new Date()
  const days = Math.round(
    (Date.UTC(year, month - 1, day) -
      Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) /
      86400000,
  )
  if (days === 0) return 'Today is the day!'
  const count = `${Math.abs(days)} ${Math.abs(days) === 1 ? 'day' : 'days'}`
  return days > 0 ? `${count} to go` : `Married ${count} ago`
}

function Details({ details = {}, onSave }) {
  function submit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    onSave({
      couple: form.get('couple').trim(),
      date: form.get('date'),
      venue: form.get('venue').trim(),
    })
  }

  return (
    <section>
      <h2>Details</h2>
      <p>{countdown(details.date)}</p>
      <form className="details" onSubmit={submit}>
        <label>
          Couple
          <input name="couple" defaultValue={details.couple} placeholder="Names" />
        </label>
        <label>
          Date
          <input name="date" type="date" defaultValue={details.date} />
        </label>
        <label>
          Venue
          <input name="venue" defaultValue={details.venue} placeholder="Venue" />
        </label>
        <button type="submit">Save</button>
      </form>
    </section>
  )
}

function AddForm({ label, onAdd }) {
  function submit(event) {
    event.preventDefault()
    const name = new FormData(event.currentTarget).get('name').trim()
    if (!name) return
    onAdd(name)
    event.currentTarget.reset()
  }

  return (
    <form className="add" onSubmit={submit}>
      <input name="name" aria-label={label} placeholder={label} required />
      <button type="submit">Add</button>
    </form>
  )
}

export default function Planner({ uid }) {
  const { wedding, error, saveDetails, addItem, updateItem, removeItem } = useWedding(uid)

  if (!wedding) return <p role="status">{error || 'Loading…'}</p>

  const tasks = toList(wedding.tasks)
  const guests = toList(wedding.guests)

  return (
    <>
      {error && <p role="alert">{error}</p>}

      <Details
        key={JSON.stringify(wedding.details)}
        details={wedding.details}
        onSave={saveDetails}
      />

      <section>
        <h2>Checklist</h2>
        <p>
          {tasks.filter((t) => t.done).length} of {tasks.length} done
        </p>
        <ul>
          {tasks.map((task) => (
            <li key={task.id}>
              <label className="name">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={(e) => updateItem('tasks', task.id, { done: e.target.checked })}
                />
                {task.name}
              </label>
              <button
                type="button"
                aria-label={`Remove ${task.name}`}
                onClick={() => removeItem('tasks', task.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        <AddForm label="New task" onAdd={(name) => addItem('tasks', { name, done: false })} />
      </section>

      <section>
        <h2>Guests</h2>
        <p>
          {guests.filter((g) => g.rsvp === 'yes').length} of {guests.length} attending
        </p>
        <ul>
          {guests.map((guest) => (
            <li key={guest.id}>
              <span className="name">{guest.name}</span>
              <select
                aria-label={`RSVP for ${guest.name}`}
                value={guest.rsvp}
                onChange={(e) => updateItem('guests', guest.id, { rsvp: e.target.value })}
              >
                <option value="pending">Pending</option>
                <option value="yes">Attending</option>
                <option value="no">Not attending</option>
              </select>
              <button
                type="button"
                aria-label={`Remove ${guest.name}`}
                onClick={() => removeItem('guests', guest.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        <AddForm
          label="New guest"
          onAdd={(name) => addItem('guests', { name, rsvp: 'pending' })}
        />
      </section>
    </>
  )
}
