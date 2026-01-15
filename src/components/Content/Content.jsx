import React from 'react'
import TodoList from './TodoList'

// toggleTodo ve destroyTodo'yu karşıla
const Content = ({ todos, toggleTodo, destroyTodo }) => {
  return (
    <section className="main">
      <input className="toggle-all" type="checkbox" />
      <label htmlFor="toggle-all">Mark all as complete</label>
      
      {/* Aşağıya ilet */}
      <TodoList 
        todos={todos} 
        toggleTodo={toggleTodo} 
        destroyTodo={destroyTodo} 
      />
    </section>
  )
}

export default Content