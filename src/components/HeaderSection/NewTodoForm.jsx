import React from 'react'

const NewTodoForm = ({ addTodo }) => {

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = e.target.elements.newTodo.value.trim();

    // Ajan Kodu 2: Form gönderiliyor mu?
    console.log("Form Submit Oldu! Yazılan metin:", text);

    if (text) {
      console.log("Fonksiyon çalıştırılıyor...");
      addTodo(text);
      e.target.reset();
    } else {
        console.log("Boş yazı gönderilmeye çalışıldı.");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input 
        name="newTodo"
        className="new-todo" 
        placeholder="What needs to be done?" 
        autoFocus 
        autoComplete="off"
      />
    </form>
  )
}

export default NewTodoForm