import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export const fetchPosts = createAsyncThunk(
    "posts/fetchPosts",
    async () => {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts")
        const data = await response.json();
        return data
    }
)

const postSlice = createSlice({
    name: "posts",
    initialState: {
        posts: [],
        status: "idle"
    },
    reducers: {
        addPost: (state, action) => {
            state.posts.push(action.payload)
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchPosts.fulfilled, (state, action) => {
            state.posts = action.payload
            state.status = "Success"
        })
    }
})
export const { addPost } = postSlice.actions
export default postSlice.reducer