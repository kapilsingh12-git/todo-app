export default function TodoFilter({ filter, onChange }) {
  const options = ['all', 'active', 'completed']

  return (
    <div className="todo-filter">
      {options.map(opt => (
        <button
          key={opt}
          className={`filter-btn${filter === opt ? ' active' : ''}`}
          onClick={() => onChange(opt)}
        >
          {opt.charAt(0).toUpperCase() + opt.slice(1)}
        </button>
      ))}
    </div>
  )
}
