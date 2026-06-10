import { createSlice } from '@reduxjs/toolkit'

export interface IData {
    id: number,
    name: string,
    job: string,

}

export interface TodoState {
    data: IData[],
    name: string,
    surname: string
}


const initialState: TodoState = {
    data: [
        {
            id: 1,
            name: "Sadi",
            job: "NeBOT"
        },
        {
            id: 2,
            name: "Mansur",
            job: "BOT"
        },
        {
            id: 3,
            name: "Sami",
            job: "UltraBOT"
        },
    ],
    name: "",
    surname: ""
}


export const Todoslice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        deleteUser: (state, { payload }) => {
            state.data = state.data.filter((e) => e.id != payload)
        },

        editUser: (state, { payload }) => {
            state.data = state.data.map((user) =>
                user.id == payload.id ? payload : user
            )
        },

        addUser: (state, { payload }) => {
            state.data.push(payload)
        }
     
    }
})


export const { deleteUser, editUser, addUser } = Todoslice.actions

export default Todoslice.reducer