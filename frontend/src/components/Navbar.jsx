import { useState } from 'react';
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <a href="#home" className="logo" onClick={closeMenu}>
        <span className="logo-icon">U</span>
        <span>
          <strong>UniFix</strong>
          <small>INJIBARA UNIVERSITY</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '--' : '|_|'}
      </button>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#how-it-works" onClick={closeMenu}>How it works</a>
        <a href="#categories" onClick={closeMenu}>Categories</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>

        <select className="language-select" aria-label="Select language">
          <option value="en">EN</option>
          <option value="am">አማ</option>
        </select>

        <a
          href="#report"
          className="nav-report-button"
          onClick={closeMenu}
        >
          Report an Issue <span>↗</span>
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
