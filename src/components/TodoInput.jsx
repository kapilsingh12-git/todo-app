import { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setValue('')
  }

  return (
    <form className="todo-input" onSubmit={handleSubmit}>
      <input
        type="text"
        className="input"
        placeholder="What needs to be done?"
        value={value}
        onChange={e => setValue(e.target.value)}
        autoFocus
      />
      <button type="submit" className="btn btn-primary">Add</button>
    </form>
  )
}
