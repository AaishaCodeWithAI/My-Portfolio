import { useState, useEffect } from 'react';
import { api } from '../api';
export default function Feedback() {
  const [list, setList] = useState([]);
  const [status, setStatus] = useState('');
  useEffect(() => { api('/feedback').then(setList).catch(e => setStatus(e.message)); }, []);
  async function save(e) {
    e.preventDefault();
    const form = e.target;
    try {
      await api('/feedback', Object.fromEntries(new FormData(form)));
      form.reset(); setStatus('Thank you. It will appear after approval.');
    } catch (err) { setStatus(err.message); }
  }
  return (
    <section className="feedback-section" id="feedback">
      <h2>Feedback</h2>
      {list.map(f => <article key={f.id}>{'★'.repeat(f.rating)} <b>{f.name}</b>: {f.message}</article>)}
      <form onSubmit={save}>
        <input name="name" placeholder="Your name" maxLength="100" required />
        <select name="rating" aria-label="Stars" defaultValue="5">{[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} stars</option>)}</select>
        <textarea name="message" placeholder="Your feedback" maxLength="1000" required />
        <button>Send feedback</button>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}
