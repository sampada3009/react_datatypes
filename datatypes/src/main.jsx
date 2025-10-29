import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import Fun from './Fun.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Fun/>
  </StrictMode>,
)
