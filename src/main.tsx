import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import Routes from '@/routes'

import '@/styles/global.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Routes />
  </StrictMode>,
)
