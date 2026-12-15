import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import App from './App'
import './portfolio.css'

const root = document.getElementById('root')
if (!root) throw new Error('Missing portfolio root element')

createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
