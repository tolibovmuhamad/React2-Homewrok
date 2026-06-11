import { createSlice } from '@reduxjs/toolkit'


const initialState = {
    data: [
        { id: 1, role: "Админ", status: true },
        { id: 2, role: "Менеджер", status: false },
        { id: 3, role: "Пользователь", status: true },
        { id: 4, role: "Пользователь", status: false },
        { id: 5, role: "Модератор", status: false },
        { id: 6, role: "Пользователь", status: true }
    ]
}

export const todo = createSlice({
    name: 'counter',
    initialState,
    reducers: {

      deleteUser: (state, {payload}) => {
        state.data = state.data.filter((el) => el.id != payload)
      },

      addUser: (state, {payload}) => {
         state.data = [...state.data, payload]
      },

      editUser: (state, {payload}) => {
        state.data = state.data.map((user) => user.id == payload.id ? payload : user)
      }
    }
})

export const { deleteUser, addUser, editUser } = todo.actions

export default todo.reducer