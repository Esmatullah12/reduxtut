import { createSlice  } from "@reduxjs/toolkit";

const initialState = [
    {id: 1, title: 'First Post', content: 'Hello!' },
    {id: 2, title: 'Second Post', content: 'More text' }
]

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        addPosts: (state, action) => {
            state.push(action.payload);
        }
    }
})

export const { addPosts } = postsSlice.actions;

export const selectAllPosts = (state: any) => state.posts;

export default postsSlice.reducer;