export default function GenreList({ genres }) {
    return (
        <ul className="genre-list">
            {genres.map((genre) => (
                <li key={genre} className="genre-list__item">{genre}</li>
            ))}
        </ul>
    )
}