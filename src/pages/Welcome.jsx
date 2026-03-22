import './Welcome.css';

export default function Welcome({ tableNum, onEnter }) {
  return (
    <div className="welcome fade-in">
      <div className="welcome-icon">🍽️</div>
      <h1 className="welcome-title">Welcome to<br /><span>La Bella</span></h1>
      <p className="welcome-subtitle">Fine Dining Experience</p>
      <div className="table-chip">📍 Table {tableNum}</div>
      <button className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '14px 36px' }} onClick={onEnter}>
        View Our Menu →
      </button>
      <div className="welcome-info">
        <div className="info-item">🕐 Open until 11 PM</div>
        <div className="info-item">⭐ 4.8 Rated</div>
        <div className="info-item">🚀 Fast Service</div>
      </div>
      <div style={{ marginTop: 40 }}>
        <button className="btn btn-outline btn-sm" onClick={() => window.location.href = '/?page=admin'} style={{ color: 'var(--text2)', fontSize: '.8rem' }}>
          👨‍💼 Admin Dashboard
        </button>
      </div>
    </div>
  );
}
