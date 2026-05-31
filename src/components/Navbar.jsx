import React, { useState } from 'react';

const navItems = [
  { key: 'home', label: 'Home' },
  { key: 'programs', label: 'Programs' },
  { key: 'nutrition', label: 'Nutrition' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'about', label: 'About' },
  { key: 'contact', label: 'Contact' },
];

export default function Navbar({ activePage, setActivePage }) {
  const [open, setOpen] = useState(false);

  function goToPage(page) {
    setActivePage(page);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <button className="logo" onClick={() => goToPage('home')} aria-label="Go to home">
          FitLife Hub
        </button>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          ☰
        </button>
        <ul className={open ? 'nav-links open' : 'nav-links'}>
          {navItems.map((item) => (
            <li key={item.key}>
              <button
                className={activePage === item.key ? 'active nav-button' : 'nav-button'}
                onClick={() => goToPage(item.key)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
