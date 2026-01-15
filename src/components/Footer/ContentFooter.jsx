import React from 'react'
import TodoCount from './TodoCount'
import TodoFilters from './TodoFilters'

const ContentFooter = ({ todos, activeFilter, setActiveFilter, clearCompleted }) => {
  return (
    <footer className="footer">
      {/* Sayaca tüm listeyi gönder ki hesaplasın */}
      <TodoCount todos={todos} />
      
      {/* Filtrelere seçili olanı ve değiştirme fonksiyonunu gönder */}
      <TodoFilters 
        activeFilter={activeFilter} 
        setActiveFilter={setActiveFilter} 
      />
      
      {/* Sadece tamamlanmış görev varsa bu butonu göster */}
      <button 
        className="clear-completed" 
        onClick={clearCompleted}
      >
        Clear completed
      </button>
    </footer>
  )
}

export default ContentFooter