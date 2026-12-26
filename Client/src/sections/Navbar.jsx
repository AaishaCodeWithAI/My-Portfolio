import { useState, useEffect } from 'react';
import { me } from '../data';

export default function Navbar({ links, page }) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);
  return (
    <header className="navbar">
      <a className="logo" href="#home">{me.name}</a>
      <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? 'open' : ''}>
        {links.map(l => <a key={l} href={'#' + l} aria-current={l === page ? 'page' : undefined} onClick={() => setOpen(false)}>{l[0].toUpperCase() + l.slice(1)}</a>)}
      </nav>
      <button className="theme-toggle" onClick={() => setDark(!dark)}>
        {dark ? 'Light' : 'Dark'} mode
      </button>
    </header>
  );
}
