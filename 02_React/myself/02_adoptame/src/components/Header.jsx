import './Header.css'
import { useAppContext } from '../context/AppContext.jsx'

export default function Header() {
    const {userName, theme, toggleTheme} = useAppContext()

    return (
        <header className="header">
            <div>
                <h1>🐾 AdoptaMe</h1>
                <small>Encuentra tu compañero ideal</small>
            </div>
            <div className="header__user">
                👤 {userName}
                <button onClick={toggleTheme}>{theme === 'dark' ? '🌙' : '☀️'}</button>
            </div>
        </header>
    )
}