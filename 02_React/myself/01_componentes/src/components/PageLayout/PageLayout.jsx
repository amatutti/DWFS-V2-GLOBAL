import Sidebar from "../Sidebar/Sidebar.jsx";
import './PageLayout.css'

export default function PageLayout({genres, featured, children}) {
    return (
        <div className="page-layout">
            <Sidebar genres={genres} featured={featured}/>
            <main className="page-layout__main">
                {children}
            </main>
        </div>
    )
}