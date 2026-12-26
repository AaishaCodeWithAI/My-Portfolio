import { useState } from 'react';
import { api } from '../api';
export default function Contact() {
  const [status, setStatus] = useState('');
  async function send(e) {
    e.preventDefault();
    const form = e.target;
    try {
      await api('/contact', Object.fromEntries(new FormData(form)));
      form.reset(); setStatus('Message sent.');
    } catch (err) { setStatus(err.message); }
  }
  return (
    <section className="contact-section" id="contact">
      <h2>Contact</h2>
      <form onSubmit={send}>
        <input id="name" name="name" placeholder="Your name" maxLength="100" required />
        <input id="email" name="email" type="email" placeholder="Email" maxLength="200" required />
        <input id="phone" name="phone" type="number" placeholder="Phone Number" maxLength="10" required />
        <textarea id="message" name="message" placeholder="Message" rows="5" maxLength="1000" required />
        <button>Send message</button>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}
