import React from 'react'

const TodoCount = ({ todos }) => {
  // Tamamlanmamış (active) görev sayısını bul
  const activeTodoCount = todos.filter(todo => !todo.completed).length;

  return (
    <span className="todo-count">
      <strong>{activeTodoCount}</strong> items left
    </span>
  )
}

export default TodoCount