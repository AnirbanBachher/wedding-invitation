import { useState } from 'react'
import { wedding } from '../weddingConfig.js'

export default function Rsvp() {
  const { rsvp } = wedding
  const [form, setForm] = useState({ name: '', guests: '1', attending: 'yes', note: '' })

  if (rsvp.useForm && rsvp.formUrl) {
    return (
      <section id="rsvp" className="section rsvp reveal">
        <h2 className="section__title">RSVP</h2>
        <p className="rsvp__lead">Kindly respond {rsvp.deadline}.</p>
        <a className="btn" href={rsvp.formUrl} target="_blank" rel="noopener noreferrer">
          Open RSVP Form
        </a>
      </section>
    )
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`RSVP — ${form.name || 'Guest'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
        `Attending: ${form.attending === 'yes' ? 'Yes' : 'No'}\n` +
        `Number of guests: ${form.guests}\n` +
        `Note: ${form.note}`,
    )
    window.location.href = `mailto:${rsvp.email}?subject=${subject}&body=${body}`
  }

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <section id="rsvp" className="section rsvp reveal">
      <h2 className="section__title">RSVP</h2>
      <p className="rsvp__lead">Kindly respond {rsvp.deadline}.</p>
      <form className="rsvp__form" onSubmit={onSubmit}>
        <label>
          Your name
          <input type="text" value={form.name} onChange={update('name')} required />
        </label>
        <label>
          Will you attend?
          <select value={form.attending} onChange={update('attending')}>
            <option value="yes">Joyfully accepts</option>
            <option value="no">Regretfully declines</option>
          </select>
        </label>
        <label>
          Number of guests
          <input
            type="number"
            min="1"
            max="20"
            value={form.guests}
            onChange={update('guests')}
          />
        </label>
        <label>
          A note for us (optional)
          <textarea rows="3" value={form.note} onChange={update('note')} />
        </label>
        <button type="submit" className="btn">
          Send RSVP
        </button>
      </form>
    </section>
  )
}
