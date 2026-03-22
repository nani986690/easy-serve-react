const BASE = import.meta.env.VITE_API_URL || 'https://easy-serve.onrender.com';

export async function getMenu() {
  const res = await fetch(`${BASE}/api/menu`);
  return res.json();
}

export async function getOrders(table) {
  const url = table ? `${BASE}/api/orders?table=${table}` : `${BASE}/api/orders`;
  const res = await fetch(url);
  return res.json();
}

export async function createOrder(payload) {
  const res = await fetch(`${BASE}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to place order');
  return res.json();
}

export async function updateOrderStatus(id, status) {
  const res = await fetch(`${BASE}/api/orders/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Failed to update order');
  return res.json();
}
