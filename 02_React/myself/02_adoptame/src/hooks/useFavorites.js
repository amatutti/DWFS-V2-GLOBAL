import { useState } from 'react'

export function useFavorites() {
    const [favorites, setFavorites] = useState([])   // array de IDs: ['d1', 'c3', ...]

    // añade el id SOLO si no estaba ya
    const addFavorite = (id) =>
        setFavorites((prev) => (prev.includes(id) ? prev : [...prev, id]))

    // quita el id: quédate con todos los que NO son ese id
    const removeFavorite = (id) =>
        setFavorites((prev) => prev.filter((fav) => fav !== id))

    // ¿está este id en la lista? → true / false
    const isFavorite = (id) => favorites.includes(id)

    // si es favorito lo quita, si no lo añade
    const toggleFavorite = (id) =>
        isFavorite(id) ? removeFavorite(id) : addFavorite(id)

    return { favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }
}