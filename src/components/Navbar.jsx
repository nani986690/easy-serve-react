import { useState, useEffect } from 'react';
import { useCart } from '../CartContext';
import './Navbar.css';

export default function Navbar({ tableNum, onCartOpen }) {
  const { totalCount } = useCart();
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
  };

  return (
    <nav className="navbar">
      <span className="nav-logo">🍽 Easy Serve</span>
      <div className="nav-right">
        <span className="nav-table">Table {tableNum}</span>
        <button className="theme-btn" onClick={toggleTheme}>
          {theme === 'dark' ? '🌙' : '☀️'}
        </button>
        {totalCount > 0 && (
          <button className="cart-btn" onClick={onCartOpen}>
            🛒<span className="cart-badge">{totalCount}</span>
          </button>
        )}
      </div>
    </nav>
  );
}
