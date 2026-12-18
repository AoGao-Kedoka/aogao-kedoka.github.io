import { useState } from 'react';
import profile from '../data/profile';
import './Navbar.css';

function Navbar({ items }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <nav className="navbar__inner container" aria-label="Main">
        <a className="navbar__brand" href="#top" onClick={close}>
          <img src="imgs/profile-logo.png" alt="" width="28" height="28" />
          {profile.name}
        </a>
        <button
          className="navbar__toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul className={`navbar__links ${open ? 'is-open' : ''}`}>
          {items.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={close}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
