import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div className="labs-demo-notice" role="status">LAB DEMO — Simulated parking occupancy; no real sensors.</div><div className="labs-demo-app"><App /></div>
  </React.StrictMode>
)
