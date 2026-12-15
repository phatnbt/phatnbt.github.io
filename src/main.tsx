import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/jetbrains-mono'
import App from './App'
import './styles.css'
import './minimal.css'
import './lab.css'

const root = document.getElementById('root')
if (!root) throw new Error('Missing portfolio root element')

createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
