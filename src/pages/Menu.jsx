import { useState } from 'react';
import { useCart } from '../CartContext';
import { useToast } from '../ToastContext';
import './Menu.css';

const CATEGORIES = ['All', 'Starters', 'Main Course', 'Desserts', 'Drinks'];

export default function Menu({ menuItems, cartOpen, onCartOpen }) {
  const [cat, setCat] = useState('All');
  const { cart, addToCart, changeQty } = useCart();
  const showToast = useToast();

  const filtered = cat === 'All' ? menuItems : menuItems.filter(i => i.cat === cat);

  const handleAdd = (item) => {
    addToCart(item);
    showToast(`${item.emoji} ${item.name} added!`);
  };

  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);
  let totalPrice = 0;
  Object.keys(cart).forEach(id => {
    const item = menuItems.find(i => i.id === id);
    if (item) totalPrice += item.price * cart[id];
  });

  return (
    <div className="menu-page fade-in">
      <div className="categories">
        {CATEGORIES.map(c => (
          <button key={c} className={`cat-pill ${c === cat ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>

      <div className="menu-grid">
        {filtered.map(item => {
          const qty = cart[item.id] || 0;
          return (
            <div className="menu-card" key={item.id}>
              <div className="menu-img">{item.emoji}</div>
              <div className="menu-body">
                <div className="menu-tags">
                  {item.veg && <span className="tag tag-veg">VEG</span>}
                  {item.pop && <span className="tag tag-pop">🔥 Popular</span>}
                </div>
                <div className="menu-name">{item.name}</div>
                <div className="menu-desc">{item.desc}</div>
                <div className="menu-footer">
                  <span className="menu-price">₹{item.price.toFixed(2)}</span>
                  {qty === 0 ? (
                    <button className="add-btn" onClick={() => handleAdd(item)}>+ Add</button>
                  ) : (
                    <div className="qty-ctrl">
                      <button className="qty-btn" onClick={() => changeQty(item.id, -1)}>−</button>
                      <span className="qty-num">{qty}</span>
                      <button className="qty-btn" onClick={() => changeQty(item.id, 1)}>+</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {totalCount > 0 && (
        <button className="float-cart" onClick={onCartOpen}>
          🛒 View Cart • {totalCount} item{totalCount > 1 ? 's' : ''} • ₹{totalPrice.toFixed(2)}
        </button>
      )}
    </div>
  );
}
