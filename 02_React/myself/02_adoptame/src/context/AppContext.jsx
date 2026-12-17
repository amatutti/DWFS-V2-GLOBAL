import { createContext, useContext, useState, useEffect } from 'react'

// 1. Crear el canal
const AppContext = createContext()

// 2. El Provider: guarda el estado global y lo "publica"
export function AppProvider({ children }) {
    const [theme, setTheme] = useState('dark')
    const userName = 'Ada Lovelace'

    const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

    // Cada vez que cambia el tema, pone o quita la clase "light" en <html>.
    // Así se activan las variables de :root.light de tu index.css
    useEffect(() => {
        document.documentElement.classList.toggle('light', theme === 'light')
    }, [theme])

    return (
        <AppContext.Provider value={{ userName, theme, toggleTheme }}>
            {children}
        </AppContext.Provider>
    )
}

// 3. Atajo para consumirlo: en vez de useContext(AppContext) en cada sitio
export function useAppContext() {
    return useContext(AppContext)
}