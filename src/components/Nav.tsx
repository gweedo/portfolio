import { useState, useRef } from 'react';
import { NAV } from '../data/cv';
import { useMenuEffects } from '../hooks/useMenuEffects';

export function Nav() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useMenuEffects(open, setOpen, navRef, burgerRef);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="at-nav" ref={navRef}>
      <div className="at-nav-row">
        <a href="#hero" className="at-brand" onClick={closeMenu}><i></i>Guido Soncini</a>

        <ul className="at-nav-links">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                {...(n.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          ref={burgerRef}
          className={`at-burger${open ? ' at-burger--open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="at-mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          type="button"
        >
          <span className="at-burger-bar" />
          <span className="at-burger-bar" />
          <span className="at-burger-bar" />
        </button>
      </div>

      <div
        id="at-mobile-menu"
        className={`at-mobile-menu${open ? ' at-mobile-menu--open' : ''}`}
        aria-hidden={!open}
      >
        <ul className="at-mobile-links">
          {NAV.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                onClick={closeMenu}
                {...(n.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
