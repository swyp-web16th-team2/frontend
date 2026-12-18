import { createRoot } from 'react-dom/client'
import App from './app'
import { initAnalytics } from './app/analytics'

initAnalytics()

createRoot(document.getElementById('root')!).render(<App />)
