import { useState, useEffect, useRef } from 'react'
import './App.css'
import { useAnimals } from '../hooks/useAnimals.js'
import { useFavorites } from "../hooks/useFavorites.js"
import FilterBar from "./FilterBar.jsx";
import AnimalGrid from "./AnimalGrid.jsx";
import FavoritesSidebar from "./FavoritesSidebar.jsx";
import Header from "./Header.jsx";
import RenderCounter from "./RenderCounter.jsx";

export default function App() {
    const renderCount = useRef(0)
    renderCount.current += 1            // se suma en CADA render

    useEffect(() => {                   // SIN array → se ejecuta tras cada render
        document.title = `AdoptaMe · ${renderCount.current} renders`
    })
    const { animals, loading } = useAnimals()
    const [species, setSpecies] = useState('all')        // valor inicial: mostrar todos
    const favs = useFavorites()

    // si es 'all' devuelve todos; si no, solo los de esa especie
    const filtered = species === 'all'
        ? animals
        : animals.filter((a) => a.species === species)                     // ¿qué condición debe cumplir cada animal "a"?

    if (loading) return <p className="app-loading">Cargando animales...</p>

    return (
        <>
        <Header/>
        <main className="app-main">
            <section>
                <FilterBar selected={species} onChange={setSpecies} />
                <AnimalGrid animals={filtered} favs={favs} />
            </section>
            <FavoritesSidebar animals={animals} favs={favs} />
        </main>
            <RenderCounter count={renderCount.current} />
        </>
    )
}