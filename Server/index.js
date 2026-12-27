import express from 'express';
import mysql from 'mysql2/promise';

const db = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3307,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'portfolio_db',
  allowPublicKeyRetrieval: true,
});
const query = async (sql, values = []) => (await db.execute(sql, values))[0];
const app = express();
app.use(express.json({ limit: '10kb' }));
const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

app.post('/api/contact', async (req, res) => {
  const b = req.body ?? {};
  const name = clean(b.name, 100), email = clean(b.email, 200), message = clean(b.message, 1000);
  if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: 'Fill in all fields with a valid email.' });
  await query('INSERT INTO messages (name, email, message) VALUES (?, ?, ?)', [name, email, message]);
  res.json({ ok: true });
});

app.get('/api/feedback', async (req, res) => {
  res.json(await query('SELECT id, name, rating, message FROM feedback WHERE approved = 1 ORDER BY id DESC'));
});

app.post('/api/feedback', async (req, res) => {
  const b = req.body ?? {};
  const name = clean(b.name, 100), message = clean(b.message, 1000), rating = Number(b.rating);
  if (!name || !message || ![1, 2, 3, 4, 5].includes(rating)) return res.status(400).json({ error: 'Add your name, stars and feedback.' });
  await query('INSERT INTO feedback (name, rating, message) VALUES (?, ?, ?)', [name, rating, message]);
  res.json({ ok: true });
});

let failed = 0;
setInterval(() => { failed = 0; }, 15 * 60 * 1000);

app.use('/api/admin', (req, res, next) => {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return res.status(500).json({ error: 'Set ADMIN_PASSWORD in server/.env' });
  if (failed >= 10) return res.status(429).json({ error: 'Too many tries. Wait 15 minutes.' });
  if (req.get('x-admin-password') !== encodeURIComponent(secret)) {
    failed++;
    return res.status(401).json({ error: 'Wrong password.' });
  }
  next();
});

const all = async () => ({
  messages: await query('SELECT * FROM messages ORDER BY id DESC'),
  feedback: await query('SELECT * FROM feedback ORDER BY id DESC'),
});
app.get('/api/admin', async (req, res) => res.json(await all()));
app.post('/api/admin/feedback/:id/approve', async (req, res) => {
  await query('UPDATE feedback SET approved = 1 WHERE id = ?', [Number(req.params.id)]);
  res.json(await all());
});
app.delete('/api/admin/feedback/:id', async (req, res) => {
  await query('DELETE FROM feedback WHERE id = ?', [Number(req.params.id)]);
  res.json(await all());
});

app.listen(5000, () => console.log('Server on http://localhost:5000'));