import { useState, useEffect } from 'react';
import { getMenu, createOrder } from './api';
import { CartProvider, useCart } from './CartContext';
import { ToastProvider } from './ToastContext';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Welcome from './pages/Welcome';
import Menu from './pages/Menu';
import Confirm from './pages/Confirm';
import Admin from './pages/Admin';
import './index.css';

function AppInner() {
  const params = new URLSearchParams(window.location.search);
  const tableNum = parseInt(params.get('table')) || 1;

  const [page, setPage] = useState('welcome');
  const [menuItems, setMenuItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState({ items: [], total: 0 });
  const { cart, clearCart, totalCount } = useCart();

  useEffect(() => {
    getMenu().then(setMenuItems).catch(console.error);
  }, []);

  const handlePlaceOrder = async () => {
    const keys = Object.keys(cart);
    if (!keys.length) return;

    let sub = 0;
    const items = keys.map(id => {
      const item = menuItems.find(i => i.id === id);
      const qty = cart[id];
      sub += item.price * qty;
      return { id, name: item.name, qty, price: item.price };
    });

    const tax = sub * 0.09;
    const total = +(sub + tax).toFixed(2);

    try {
      await createOrder({ table: tableNum, items, total, note: '' });
      setLastOrder({ items, total });
      clearCart();
      setCartOpen(false);
      setPage('confirm');
    } catch (err) {
      console.error(err);
    }
  };

  const showNav = page !== 'welcome';

  return (
    <>
      {showNav && (
        <Navbar
          tableNum={tableNum}
          onCartOpen={() => setCartOpen(true)}
        />
      )}

      {page === 'welcome' && (
        <Welcome tableNum={tableNum} onEnter={() => setPage('menu')} />
      )}
      {page === 'menu' && (
        <Menu
          menuItems={menuItems}
          cartOpen={cartOpen}
          onCartOpen={() => setCartOpen(true)}
        />
      )}
      {page === 'confirm' && (
        <Confirm
          items={lastOrder.items}
          total={lastOrder.total}
          onBack={() => setPage('menu')}
          onAdmin={() => setPage('admin')}
        />
      )}
      {page === 'admin' && (
        <Admin onBack={() => setPage('welcome')} />
      )}

      {page === 'menu' && (
        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          menuItems={menuItems}
          onPlaceOrder={handlePlaceOrder}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <AppInner />
      </CartProvider>
    </ToastProvider>
  );
}
