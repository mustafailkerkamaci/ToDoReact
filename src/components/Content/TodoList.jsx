import React from 'react'
import TodoItem from './TodoItem'

// toggleTodo ve destroyTodo'yu buraya da ekle
const TodoList = ({ todos, toggleTodo, destroyTodo }) => {
  return (
    <ul className="todo-list">
      {todos && todos.map((todo) => (
        <TodoItem 
          key={todo.id} 
          todo={todo} 
          toggleTodo={toggleTodo}   // <-- İlet
          destroyTodo={destroyTodo} // <-- İlet
        />
      ))}
    </ul>
  )
}

export default TodoList