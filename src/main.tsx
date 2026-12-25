import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'

if (import.meta.env.VITE_DISTRIBUTION_CHANNEL !== 'commercial-app') {
  const fonts = document.createElement('link')
  fonts.rel = 'stylesheet'
  fonts.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+HK:wght@400;500;600;700;800&family=Newsreader:ital,wght@1,600&display=swap'
  document.head.append(fonts)
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
