import './AnimalCard.css';

export default function AnimalCard({animal, favs}) {
    return (
        <article className="animal-card">
            <span className="animal-card__emoji">{animal.emoji}</span>
            <h3>{animal.name}</h3>
            <p>Raza: {animal.breed}</p>
            <p>Edad: {animal.age} {animal.age === 1 ? 'año' : 'años'}</p>
            <button className="animal-card__btn"
                    onClick={() => favs.toggleFavorite(animal.id)}>{favs.isFavorite(animal.id) ? '❤️ Favorito' : '🤍 Añadir'}</button>
        </article>
    )
}