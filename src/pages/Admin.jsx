import { useState, useEffect } from 'react';
import { getOrders, updateOrderStatus } from '../api';
import { useToast } from '../ToastContext';
import './Admin.css';

const COLS = [
  { status: 'New',       dot: 'var(--red)',    next: 'Preparing', action: 'Start Preparing' },
  { status: 'Preparing', dot: 'var(--yellow)', next: 'Served',    action: 'Mark Served'     },
  { status: 'Served',    dot: 'var(--green)',  next: null,        action: null              },
];

export default function Admin({ onBack }) {
  const [orders, setOrders] = useState([]);
  const [tableFilter, setTableFilter] = useState('all');
  const showToast = useToast();

  const load = async () => {
    const data = await getOrders();
    setOrders(data);
  };

  useEffect(() => { load(); }, []);

  const tables = [...new Set(orders.map(o => o.table))].sort((a, b) => a - b);
  const filtered = tableFilter === 'all' ? orders : orders.filter(o => String(o.table) === tableFilter);

  const total = orders.reduce((a, o) => a + o.total, 0);
  const avg = orders.length ? total / orders.length : 0;

  const advance = async (id, next) => {
    await updateOrderStatus(id, next);
    showToast('Order updated to ' + next);
    load();
  };

  return (
    <div className="admin fade-in">
      <div className="admin-header">
        <h2 className="admin-title">📊 Dashboard</h2>
        <div className="admin-controls">
          <select className="filter-select" value={tableFilter} onChange={e => setTableFilter(e.target.value)}>
            <option value="all">All Tables</option>
            {tables.map(t => <option key={t} value={t}>Table {t}</option>)}
          </select>
          <button className="btn btn-outline btn-sm" onClick={onBack}>← Back</button>
        </div>
      </div>

      <div className="revenue-grid">
        <div className="rev-card">
          <div className="rev-label">Total Revenue</div>
          <div className="rev-val">₹{total.toFixed(0)}</div>
          <div className="rev-sub">↑ Live from DB</div>
        </div>
        <div className="rev-card">
          <div className="rev-label">Orders Today</div>
          <div className="rev-val">{orders.length}</div>
          <div className="rev-sub">↑ Real-time</div>
        </div>
        <div className="rev-card">
          <div className="rev-label">Avg Order</div>
          <div className="rev-val">₹{avg.toFixed(0)}</div>
          <div className="rev-sub">Per table</div>
        </div>
      </div>

      <div className="kanban">
        {COLS.map(col => {
          const colOrders = filtered.filter(o => o.status === col.status);
          return (
            <div className="kanban-col" key={col.status}>
              <div className="col-head">
                <div className="col-dot" style={{ background: col.dot }} />
                <span className="col-title">{col.status}</span>
                <span className="col-count">{colOrders.length}</span>
              </div>
              {colOrders.length === 0 && (
                <p style={{ fontSize: '.8rem', color: 'var(--text2)', textAlign: 'center', padding: '20px 0' }}>No orders</p>
              )}
              {colOrders.map(o => (
                <div className="order-card" key={o._id}>
                  <div className="oc-head">
                    <span className="oc-table">Table {o.table}</span>
                    <span className="oc-time">{o.time}</span>
                  </div>
                  <div className="oc-items">{o.items.map(i => `${i.name} ×${i.qty}`).join(', ')}</div>
                  {o.note && <div className="oc-note">📝 {o.note}</div>}
                  <div className="oc-footer">
                    <span className="oc-total">₹{o.total.toFixed(2)}</span>
                    {col.action
                      ? <button className="btn btn-primary btn-sm" onClick={() => advance(o._id, col.next)}>{col.action}</button>
                      : <span className="status-badge badge-served">✅ Done</span>
                    }
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
