import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../../../context/AppContext';
import Icon from '../../common/Icon/Icon';
import { RESUME_URL } from '../../../data/links';
import './Navbar.css';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' }
];

const Navbar = () => {
  const { state, dispatch } = useAppContext();
  const { isMenuOpen } = state;
  const toggleRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = navItems.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.35;
      });
      const current = atBottom ? navItems[navItems.length - 1] : passed[passed.length - 1];
      setActiveSection(current ? current.id : '');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    // The page behind the open menu can't be reached or scrolled
    const behind = document.querySelectorAll('main, .footer');
    const toggle = toggleRef.current;
    behind.forEach((el) => { el.inert = true; });
    document.documentElement.classList.add('menu-open');
    const handleKey = (e) => {
      if (e.key !== 'Escape') return;
      dispatch({ type: 'SET_MENU_OPEN', payload: false });
      toggle.focus();
    };
    window.addEventListener('keydown', handleKey);
    const wide = window.matchMedia('(min-width: 861px)');
    const handleWide = () => dispatch({ type: 'SET_MENU_OPEN', payload: false });
    wide.addEventListener('change', handleWide);
    return () => {
      behind.forEach((el) => { el.inert = false; });
      document.documentElement.classList.remove('menu-open');
      window.removeEventListener('keydown', handleKey);
      wide.removeEventListener('change', handleWide);
    };
  }, [isMenuOpen, dispatch]);

  const closeMenu = () => dispatch({ type: 'SET_MENU_OPEN', payload: false });

  return (
    <header className={`navbar ${isScrolled || isMenuOpen ? 'navbar-solid' : ''}`}>
      <a href="#home" className="navbar-name" onClick={closeMenu}>Shubham Jagtap</a>

      <button
        type="button"
        ref={toggleRef}
        className="navbar-toggle"
        onClick={() => dispatch({ type: 'TOGGLE_MENU' })}
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMenuOpen}
        aria-controls="site-menu"
      >
        <Icon name={isMenuOpen ? 'close' : 'menu'} size={26} />
      </button>

      <nav id="site-menu" className={`navbar-menu ${isMenuOpen ? 'navbar-menu-open' : ''}`} aria-label="Main">
        <ul>
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={closeMenu}
                aria-current={activeSection === id ? 'true' : undefined}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a className="navbar-resume" href={RESUME_URL} download="Shubham_Jagtap_Resume.pdf" onClick={closeMenu}>
          Resume <Icon name="download" size={16} />
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
