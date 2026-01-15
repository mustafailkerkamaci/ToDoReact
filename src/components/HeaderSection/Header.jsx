import React from 'react'
import Title from './Title'
import NewTodoForm from './NewTodoForm'

const Header = ({ addTodo }) => {
  // Ajan Kodu 1: Header'a fonksiyon geldi mi?
  console.log("Header Bileşeni: addTodo fonksiyonu bana ulaştı mı?", addTodo ? "EVET ✅" : "HAYIR ❌");

  return (
    <header className="header">
      <Title />
      {/* Fonksiyonu NewTodoForm'a paslıyoruz */}
      <NewTodoForm addTodo={addTodo} />
    </header>
  )
}

export default Header