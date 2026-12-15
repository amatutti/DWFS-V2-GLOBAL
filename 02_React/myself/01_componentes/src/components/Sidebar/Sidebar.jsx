import './Sidebar.css'
import GenreList from './GenreList.jsx'

export default function Sidebar({ genres, featured }) {
    return (
        <aside className="sidebar">
            <h3 className="sidebar__title">Filtrar por</h3>
            <GenreList genres={genres} />

            <h3 className="sidebar__title">⭐ Destacado</h3>
            <div className="featured">
                <span className="featured__image">{featured.image}</span>
                <strong>{featured.title}</strong>
                <small>{featured.genre} · ⭐ {featured.rating.toFixed(1)}</small>
            </div>
        </aside>
    )
}