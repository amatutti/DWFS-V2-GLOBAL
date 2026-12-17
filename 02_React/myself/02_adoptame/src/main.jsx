import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './components/index.css'
import App from './components/App.jsx'
import { AppProvider } from './context/AppContext.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AppProvider>
            <App/>
        </AppProvider>
    </StrictMode>,
)
