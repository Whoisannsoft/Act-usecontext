import React from 'react';
import { NavLink } from 'react-router-dom';
import { Film, Bookmark, Home } from 'lucide-react';
import './Navbar.css';

export const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Film size={28} />
        <span>MovieStream</span>
      </div>
      <div className="navbar-links">
        <NavLink 
          to="/catalogue" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          <Home size={20} />
          <span>Catálogo</span>
        </NavLink>
        <NavLink 
          to="/saved" 
          className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
        >
          <Bookmark size={20} />
          <span>Guardadas</span>
        </NavLink>
      </div>
    </nav>
  );
};
