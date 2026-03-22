import { useCart } from '../CartContext';
import './CartDrawer.css';

export default function CartDrawer({ open, onClose, menuItems, onPlaceOrder }) {
  const { cart, changeQty, removeItem, totalCount } = useCart();

  const keys = Object.keys(cart);
  let sub = 0;
  keys.forEach(id => {
    const item = menuItems.find(i => i.id === id);
    if (item) sub += item.price * cart[id];
  });
  const tax = sub * 0.09;
  const grand = sub + tax;

  return (
    <>
      <div className={`overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-drawer ${open ? 'open' : ''}`}>
        <div className="drawer-head">
          <h2>🛒 Your Cart</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="cart-items">
          {keys.length === 0 ? (
            <div className="cart-empty">
              <div className="icon">🛒</div>
              <p>Your cart is empty</p>
              <p style={{ fontSize: '.8rem', marginTop: 8, color: 'var(--text2)' }}>Add items from the menu</p>
            </div>
          ) : keys.map(id => {
            const item = menuItems.find(i => i.id === id);
            if (!item) return null;
            return (
              <div className="cart-item" key={id}>
                <div className="ci-info">
                  <div className="ci-name">{item.emoji} {item.name}</div>
                  <div className="ci-price">₹{item.price.toFixed(2)} each</div>
                </div>
                <div className="ci-ctrl">
                  <button className="qty-btn" onClick={() => changeQty(id, -1)}>−</button>
                  <span className="qty-num">{cart[id]}</span>
                  <button className="qty-btn" onClick={() => changeQty(id, 1)}>+</button>
                  <button className="ci-remove" onClick={() => removeItem(id)}>🗑</button>
                </div>
              </div>
            );
          })}
        </div>

        {keys.length > 0 && (
          <div className="drawer-foot">
            <div className="totals">
              <div className="total-row"><span>Subtotal</span><span>₹{sub.toFixed(2)}</span></div>
              <div className="total-row"><span>Tax (9%)</span><span>₹{tax.toFixed(2)}</span></div>
              <div className="total-row grand"><span>Total</span><span>₹{grand.toFixed(2)}</span></div>
            </div>
            <button className="btn btn-primary btn-full" onClick={onPlaceOrder}>Place Order 🚀</button>
          </div>
        )}
      </div>
    </>
  );
}
