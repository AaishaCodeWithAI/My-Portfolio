import { useState } from 'react';

export default function Dashboard() {
  const [password, setPassword] = useState('');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  async function call(url = '', method = 'GET') {
    try {
      const res = await fetch('/api/admin' + url, { method, headers: { 'x-admin-password': encodeURIComponent(password) } });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || 'Cannot reach the server.');
      setData(body);
      setError('');
    } catch (err) { setError(err.message); }
  }

  if (!data) return (
    <section className="dashboard-section">
      <h2>Dashboard login</h2>
      <form onSubmit={e => { e.preventDefault(); call(); }}>
        <input type="password" aria-label="Password" placeholder="Admin password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button>Log in</button>
        <p role="alert">{error}</p>
      </form>
    </section>
  );

  return (
    <section>
      <h2>Dashboard</h2>
      <button onClick={() => { setData(null); setPassword(''); }}>Log out</button>
      <p role="alert">{error}</p>
      <h3>Messages ({data.messages.length})</h3>
      {data.messages.map(m => <article key={m.id}><b>{m.name}</b> ({m.email})<p>{m.message}</p></article>)}
      <h3>Feedback ({data.feedback.length})</h3>
      {data.feedback.map(f => (
        <article key={f.id}>
          <b>{f.name}</b>, {f.rating} stars<p>{f.message}</p>
          {f.approved ? <span>Approved </span> : <button onClick={() => call(`/feedback/${f.id}/approve`, 'POST')}>Approve</button>}
          <button onClick={() => call(`/feedback/${f.id}`, 'DELETE')}>Delete</button>
        </article>
      ))}
    </section>
  );
}
