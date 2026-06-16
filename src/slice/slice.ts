import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'


const initialState = {
  data: [],
  isLoading: false,
  error: null
}

const API = 'https://to-dos-api.softclub.tj/api/to-dos'

export const getUser = createAsyncThunk('counter/getUser', async() => {
    try {
        const {data} = await axios.get(API)
        return data.data
    } catch (error) {
        console.error(error);
    }
}) 

export const deleteUser = createAsyncThunk('counter/deleteUser', async(id) => {
    try {
        await axios.delete(`${API}?id=${id}`)

    } catch (error) {
        console.error(error);
    }
})

export const dataUser = createSlice({
  name: 'counter',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(getUser.pending, (state, {payload}) => {
        state.isLoading = true
        state.error = false
    })
    builder.addCase(getUser.fulfilled, (state, {payload}) => {
        state.isLoading = false
        state.error = false
        state.data = payload;
    })
    builder.addCase(getUser.rejected, (state, {payload}) => {
        state.isLoading = false
        state.error = true
    })
  }
})

export const {  } = dataUser.actions
export default dataUser.reducer