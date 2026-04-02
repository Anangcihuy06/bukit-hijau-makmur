'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // Mencegah scroll saat menu terbuka
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">Bukit Hijau Makmur</div>
        
        {/* Hamburger Icon */}
        <button 
          className="menu-toggle" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className={`hamburger ${isOpen ? 'active' : ''}`}></span>
        </button>

        {/* Navigation Menu */}
        <nav className={`nav-menu ${isOpen ? 'open' : ''}`}>
          <ul className="nav-links">
            <li><a href="/" onClick={closeMenu}>Beranda</a></li>
            <li><a href="#about" onClick={closeMenu}>Tentang Kami</a></li>
            <li><a href="#services" onClick={closeMenu}>Layanan</a></li>
            <li><a href="#blog" onClick={closeMenu}>Blog</a></li>
            <li>
              <a 
                href="https://wa.me/6281369246850" 
                className="btn btn-primary" 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                Kontak Kami
              </a>
            </li>
          </ul>
        </nav>
        
        {/* Overlay for mobile background click to close */}
        {isOpen && <div className="nav-overlay" onClick={closeMenu}></div>}
      </div>
    </header>
  );
}
