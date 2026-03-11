import { configureStore } from '@reduxjs/toolkit'
import postReducer from '../features/postReducer'

export const store = configureStore({
    reducer: {
        posts: postReducer
    }
})