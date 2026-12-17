import './RenderCounter.css'

export default function RenderCounter({count}) {
    return (
        <footer className="render-counter">
            🔄 Renders del componente raíz: {count}
        </footer>
    )
}