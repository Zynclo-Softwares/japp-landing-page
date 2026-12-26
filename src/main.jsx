import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from '@/App.jsx'
import '@/index.css'

const root = document.getElementById('root')
const app = <BrowserRouter><App /></BrowserRouter>

// The landing page ships as prerendered HTML. The dev server and 404.html start from an empty root.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
