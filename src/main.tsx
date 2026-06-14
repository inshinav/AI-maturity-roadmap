import React from 'react'
import ReactDOM from 'react-dom/client'

// Variable-шрифты с кириллицей через @fontsource — одна семья с Growth OS, CRM
// и Growth-стратегией.
import '@fontsource-variable/onest'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'

import './index.css'
import App from './App.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
