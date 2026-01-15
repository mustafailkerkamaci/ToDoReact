import React from 'react'

// Fonksiyonları prop olarak aldık
const TodoItem = ({ todo, toggleTodo, destroyTodo }) => {
  
  const onChange = (id) => {
      toggleTodo(id);
  }

  const onDestroy = (id) => {
      destroyTodo(id);
  }

  return (
    // Eğer completed ise CSS sınıfını değiştir (Rengi solduran bu!)
    <li className={todo.completed ? "completed" : ""}>
      <div className="view">
        <input 
          className="toggle" 
          type="checkbox" 
          checked={todo.completed} 
          onChange={() => onChange(todo.id)} // Tıklanınca toggleTodo çalışsın
        />
        <label>{todo.text}</label>
        
        {/* Çarpıya basınca destroyTodo çalışsın */}
        <button className="destroy" onClick={() => onDestroy(todo.id)}></button>
      </div>
    </li>
  )
}

export default TodoItem