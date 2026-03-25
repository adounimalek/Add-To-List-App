import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import Addtodo from './Addtodo'
import Todoitem from './Todoitem'

const Todoliste = () => {
  const todos = useSelector((state) => state.todo.todolist)
  const [showdone, setShowdone] = useState(false)

  return (
    <div className="todo-list">
      <Addtodo />
      <button className="btn-filter" onClick={() => setShowdone(!showdone)}>
        {showdone ? '○ Show Undone' : '✔ Show Done'}
      </button>
      {todos
        .filter((todo) => todo.isDone === showdone)
        .map((todo) => (
          <Todoitem key={todo.id} todo={todo} />
        ))}
    </div>
  )
}

export default Todoliste