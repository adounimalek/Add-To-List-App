import React from 'react'
import { deleteTask, doneTask } from '../redux/todoSlice/todoSlice'
import { useDispatch } from 'react-redux'
import EditTaskModal from './EditTask'

const Todoitem = ({ todo }) => {
  const dispatch = useDispatch()

  return (
    <div className={`todo-item ${todo.isDone ? 'done' : 'undone'}`}>
      <div className="todo-status-bar" />
      <div className="todo-content">
        <h2 className="todo-title">{todo.title}</h2>
        <p className="todo-desc">{todo.description}</p>
      </div>
      <div className="todo-actions">
        <button
          className={`btn-status ${todo.isDone ? 'btn-status--done' : 'btn-status--pending'}`}
          onClick={() => dispatch(doneTask({ id: todo.id }))}
        >
          {todo.isDone ? '✔ Done' : '○ undone'}
        </button>
        <EditTaskModal id={todo.id} />
        <button
          className="btn-delete"
          onClick={() => dispatch(deleteTask({ id: todo.id }))}
        >
          🗑
        </button>
      </div>
    </div>
  )
}

export default Todoitem