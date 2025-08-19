import React from 'react';
import './Header.css';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <h1 className="logo-text">The Bake bar</h1>
          <p className="tagline">Catching Sweet Delights</p>
        </div>
        <nav className="nav">
          <ul className="nav-list">
            <li>
              <button
                className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                onClick={() => onNavigate('home')}
              >
                Home
              </button>
            </li>
            <li>
              <button
                className={`nav-link ${activeSection === 'menu' ? 'active' : ''}`}
                onClick={() => onNavigate('menu')}
              >
                Menu
              </button>
            </li>
            <li>
              <button
                className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                onClick={() => onNavigate('contact')}
              >
                Contact Us
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;