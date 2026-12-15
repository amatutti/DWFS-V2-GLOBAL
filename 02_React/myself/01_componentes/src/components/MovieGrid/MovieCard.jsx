import './MovieCard.css'

export default function MovieCard({movie}) {
    return (
        <article className="movie-card">
            <div className="movie-card__image" style={{backgroundColor: movie.color}}>{movie.image}</div>
            <div className="movie-card__body">
                <h3 className="movie-card__title">{movie.title}</h3>
                <strong>{movie.description}</strong>
                <span className="movie-card__date">{movie.year}</span>
                <small>{movie.genre} · ⭐ {movie.rating.toFixed(1)}</small>
                <button className="movie-card__button">Ver más</button>
            </div>
        </article>
    )
}