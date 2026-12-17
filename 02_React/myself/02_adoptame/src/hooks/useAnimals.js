import { useState, useEffect } from 'react'

const MOCK_DATA = [
    { id: "d1", name: "Rocky",   species: "dog",    emoji: "🐶", breed: "Labrador",       age: 2 },
    { id: "d2", name: "Luna",    species: "dog",    emoji: "🐕", breed: "Border Collie",  age: 4 },
    { id: "d3", name: "Max",     species: "dog",    emoji: "🦮", breed: "Golden Retriever", age: 1 },
    { id: "c1", name: "Misu",    species: "cat",    emoji: "🐱", breed: "Siamés",         age: 3 },
    { id: "c2", name: "Olivia",  species: "cat",    emoji: "🐈", breed: "Maine Coon",     age: 5 },
    { id: "c3", name: "Simba",   species: "cat",    emoji: "😸", breed: "Persa",          age: 2 },
    { id: "r1", name: "Pelusa",  species: "rabbit", emoji: "🐰", breed: "Angora",         age: 1 },
    { id: "r2", name: "Thumper", species: "rabbit", emoji: "🐇", breed: "Holandés",       age: 3 },
    { id: "s1", name: "Viper", species: "snake", emoji: "🐍", breed: "Anaconda",       age: 10 },
];

export function useAnimals() {
    const [animals, setAnimals] = useState([])     // empieza vacío
    const [loading, setLoading] = useState(true)   // empieza "cargando"
    const [error, setError] = useState(null)

    useEffect(() => {
        // simula un fetch que tarda 1 segundo
        const timer = setTimeout(() => {
        setAnimals(MOCK_DATA)   // guarda MOCK_DATA en el estado animals
        setLoading(false)   // indica que ya no está cargando
        }, 1000)

        return () => clearTimeout(timer)   // limpieza: si el componente desaparece, cancela el timer
    }, [])                               // ¿qué array hace que se ejecute SOLO al montar?

    return { animals, loading, error }
}