import React from 'react'

const TodoFilters = ({ activeFilter, setActiveFilter }) => {
  return (
    <ul className="filters">
      <li>
        <a 
          href="#/" 
          className={activeFilter === "all" ? "selected" : ""} 
          onClick={() => setActiveFilter("all")}
        >
          All
        </a>
      </li>
      <li>
        <a 
          href="#/" 
          className={activeFilter === "active" ? "selected" : ""}
          onClick={() => setActiveFilter("active")}
        >
          Active
        </a>
      </li>
      <li>
        <a 
          href="#/" 
          className={activeFilter === "completed" ? "selected" : ""}
          onClick={() => setActiveFilter("completed")}
        >
          Completed
        </a>
      </li>
    </ul>
  )
}

export default TodoFilters