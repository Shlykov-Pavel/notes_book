import { configureStore } from '@reduxjs/toolkit'
import notesReducer from '../pages/noteSlice'

const store = configureStore({
    reducer: {
        notes: notesReducer
    },
})

export default store