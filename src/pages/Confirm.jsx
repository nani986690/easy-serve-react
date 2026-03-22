import './Confirm.css';

export default function Confirm({ items, total, onBack, onAdmin }) {
  return (
    <div className="confirm fade-in">
      <div className="confirm-icon">✅</div>
      <h1 className="confirm-title">Order Placed!</h1>
      <p className="confirm-sub">Hang tight, we're preparing your food.</p>
      <div className="eta">⏱ Estimated time: <span>20–25 min</span></div>
      <div className="order-summary-card">
        {items.map((i, idx) => (
          <div className="os-row" key={idx}>
            <span>{i.name} ×{i.qty}</span>
            <span>₹{(i.price * i.qty).toFixed(2)}</span>
          </div>
        ))}
        <div className="os-row last">
          <span>Total</span><span>₹{total.toFixed(2)}</span>
        </div>
      </div>
      <button className="btn btn-primary" onClick={onBack}>Back to Menu</button>
      <div style={{ marginTop: 12 }}>
        <button className="btn btn-outline btn-sm" onClick={onAdmin}>View Admin Dashboard</button>
      </div>
    </div>
  );
}
