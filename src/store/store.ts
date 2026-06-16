import { configureStore } from '@reduxjs/toolkit'
import dataUser from '../slice/slice'

export default configureStore({
  reducer: {
    counter: dataUser
  }
})