import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  todolist: [
    {
      id: Math.random(),
      title: 'Todo item 1',
      description: 'Description of todo item 1',
      isDone: false,
    },
    {
      id: Math.random(),
      title: 'Todo item 2',
      description: 'Description of todo item 2',
      isDone: false,
    },
    {
      id: Math.random(),
      title: 'Todo item 3',
      description: 'Description of todo item 3',
      isDone: false,
    },
  ],
}

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.todolist.push(action.payload)
    },
    deleteTask: (state, action) => {
      state.todolist = state.todolist.filter((el) => el.id !== action.payload.id)
    },
    doneTask: (state, action) => {
      let i = state.todolist.findIndex((el) => el.id === action.payload.id)
      state.todolist[i] = { ...state.todolist[i], isDone: !state.todolist[i].isDone }
    },
    EditTask: (state, action) => {
      let i = state.todolist.findIndex((el) => el.id === action.payload.id)
      state.todolist[i] = {
        ...state.todolist[i],
        title: action.payload.edited.title,
        description: action.payload.edited.description,
      }
    },
  }, // ← accolade fermante manquante corrigée
})

export const { addTask, deleteTask, doneTask, EditTask } = todoSlice.actions

export default todoSlice.reducer