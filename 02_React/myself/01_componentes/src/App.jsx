import './App.css'
import Navbar from "./components/Navbar/Navbar.jsx";
import PageLayout from "./components/PageLayout/PageLayout.jsx";
import Footer from "./components/Footer/Footer.jsx";
import {movies, genres} from './data/movies.js'
import MovieGrid from "./components/MovieGrid/MovieGrid.jsx";
const links = ['Inicio', 'Estrenos', 'Géneros', 'Contacto'];

const featured = movies[0]   // la primera película será la destacada

function App() {
    return (
        <div className="app">
            <Navbar links={links} />
            <PageLayout genres={genres} featured={featured}>
                <MovieGrid movies={movies} />
            </PageLayout>
            <Footer year={2026} />
        </div>
    )
}

export default App