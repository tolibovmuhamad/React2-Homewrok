import { configureStore } from '@reduxjs/toolkit'
import  todo  from '../slice/slice'

export default configureStore({
  reducer: {
    counter: todo,
  }
})