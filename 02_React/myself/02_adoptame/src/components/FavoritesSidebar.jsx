import './FavoritesSidebar.css'
import { useAppContext } from '../context/AppContext.jsx'

export default function FavoritesSidebar({ animals, favs }) {
    // favs.favorites solo tiene IDs ['d1', 'd3'].
    // Recuperamos los animales completos cuyo id es favorito:
    const favAnimals = animals.filter((a) => favs.isFavorite(a.id))
    const { userName } = useAppContext()

    return (
        <aside className="favorites">
            <h3>❤️ Favoritos de {userName}</h3>

            {favAnimals.length === 0 ? (
                <p>Aún no tienes favoritos</p>
            ) : (
                <ul>
                    {favAnimals.map((a) => (
                        <li key={a.id}>
                            <span>{a.emoji} {a.name} · {a.breed}</span>
                            <button onClick={() => favs.removeFavorite(a.id)}>✕</button>
                        </li>
                    ))}
                </ul>
            )}

            <p>
                {favAnimals.length} {favAnimals.length === 1 ? 'animal guardado' : 'animales guardados'}
            </p>
        </aside>
    )
}