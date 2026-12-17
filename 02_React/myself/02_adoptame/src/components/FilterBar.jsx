import './FilterBar.css';

const options = [{value: 'all', label: 'Todos'},
    {value: 'dog', label: 'Perros'},
    {value: 'cat', label: 'Gatos'},
    {value: 'rabbit', label: 'Conejos'},
    {value: 'snake', label: 'Serpientes'}]

export default function FilterBar({selected, onChange}) {
    return (
        <div className="filter-bar">
            Filtrar por: {options.map(opt => (
            <button
                key={opt.value}
                className={selected === opt.value ? 'filter-bar__btn active' : 'filter-bar__btn'}
                onClick={() => onChange(opt.value)}>
                {opt.label}
            </button>))}
        </div>
    )
}