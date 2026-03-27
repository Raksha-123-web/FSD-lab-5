import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container">
      <header className="header">
        <h1>My Progressive Web App</h1>
        <p className="subtitle">Blazing Fast. Installable. Beautiful.</p>
      </header>
      
      <main className="main-content">
        <div className="card glass-card">
          <h2>Interactive Counter</h2>
          <p>Test the dynamic React state within your PWA.</p>
          <div className="counter-display">
            <span className="count-number">{count}</span>
          </div>
          <div className="button-group">
            <button onClick={() => setCount(count - 1)} className="btn primary-btn">- Decrease</button>
            <button onClick={() => setCount(0)} className="btn secondary-btn">Reset</button>
            <button onClick={() => setCount(count + 1)} className="btn primary-btn">+ Increase</button>
          </div>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <h3>🚀 Fast Performance</h3>
            <p>Vite powers extremely fast HMR and optimized builds.</p>
          </div>
          <div className="feature-card">
            <h3>📱 Installable</h3>
            <p>Add this app to your home screen natively using the browser menu!</p>
          </div>
          <div className="feature-card">
            <h3>🌐 Offline Ready</h3>
            <p>Once loaded, it caches resources so you can use it offline!</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
