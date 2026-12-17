import { useState, useEffect } from 'react'
import AnimalCard from './AnimalCard.jsx'
import './AnimalGrid.css'

export default function AnimalGrid({ animals, favs }) {
    const [message, setMessage] = useState('')

    useEffect(() => {
        setMessage(`${animals.length} ${animals.length === 1 ? 'animal disponible' : 'animales disponibles'} `)
    }, [animals])                     // ¿de qué variable depende el mensaje?

    return (
        <section>
            <p className="animal-grid__message">{message}</p>
            <div className="animal-grid">
                {animals.map((animal) => <AnimalCard key={animal.id} animal={animal} favs={favs}/>)}
            </div>
        </section>
    )
}