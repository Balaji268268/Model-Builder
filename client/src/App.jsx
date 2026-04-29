import { Routes, Route, Navigate } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<div className="loading-screen"><h1 style={{ color: 'var(--text-primary)' }}>Login — Coming in Plan 01-03</h1></div>} />
      <Route path="/signup" element={<div className="loading-screen"><h1 style={{ color: 'var(--text-primary)' }}>Signup — Coming in Plan 01-03</h1></div>} />
      <Route path="/dashboard" element={<div className="loading-screen"><h1 style={{ color: 'var(--text-primary)' }}>Dashboard — Coming in Plan 01-03</h1></div>} />
    </Routes>
  );
}

export default App;
