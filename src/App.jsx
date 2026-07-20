import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import TodoFilter from './components/TodoFilter'
import './App.css'

let nextId = 1

export default function App() {
  const [todos, setTodos] = useState([
    { id: nextId++, text: 'Buy groceries', completed: false },
    { id: nextId++, text: 'Read a book', completed: false },
    { id: nextId++, text: 'Go for a walk', completed: true },
  ])
  const [filter, setFilter] = useState('all') // 'all' | 'active' | 'completed'

  function addTodo(text) {
    setTodos(prev => [...prev, { id: nextId++, text, completed: false }])
  }

  function toggleTodo(id) {
    setTodos(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  function clearCompleted() {
    setTodos(prev => prev.filter(t => !t.completed))
  }

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const activeCount = todos.filter(t => !t.completed).length

  return (
    <div className="app">
      <h1 className="app-title">To-Do List</h1>
      <div className="card">
        <TodoInput onAdd={addTodo} />
        <TodoFilter filter={filter} onChange={setFilter} />
        <TodoList todos={filtered} onToggle={toggleTodo} onDelete={deleteTodo} />
        <div className="footer">
          <span className="footer-count">{activeCount} item{activeCount !== 1 ? 's' : ''} left</span>
          <button className="btn-link" onClick={clearCompleted}>
            Clear completed
          </button>
        </div>
      </div>
    </div>
  )
}
