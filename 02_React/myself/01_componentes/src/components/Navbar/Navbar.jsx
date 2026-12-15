import './Navbar.css';

export default function Navbar({links}) {
    return (
        <nav className="navbar">
            <span className="navbar__logo">🎬 CineReact</span>
            <ul className="navbar__links">
                {links.map((link) => (
                    <li key={link} className="navbar__link"><a href="#">{link}</a></li>
                ))}
            </ul>
        </nav>
    )
}