import { configureStore } from "@reduxjs/toolkit";
import type { Action } from "@reduxjs/toolkit";

import postsReducer from "@/features/posts/postsSlice";
import usersReducer from '@/features/users/usersSlice';
import authReducer from '@/features/auth/authSlice';

// Initial state for the counter
interface CounterState{
    value: number;
}

// An example of a simple counter reducer that show how a Redux Reducer works inside.
// We will replace this with a more complex reducer later.
function counterReducer(state: CounterState = { value: 0}, action: Action){
    switch (action.type){
        default:
            return state;
    }
}

export const store = configureStore({
  // Pass in the root reducer setup as the `reducer` argument
  reducer: {
    // Declare that `state.counter` will be updated by the `counterReducer` function
    counter: counterReducer,
    posts: postsReducer,
    users: usersReducer,
    auth: authReducer

  }
})

// The `store` object is now configured with the root reducer and can be used in the app because we used TypeScript's `configureStore` function.
// Infer the type of `store`
export type AppStore = typeof store
// Infer the `AppDispatch` type from the store itself
export type AppDispatch = typeof store.dispatch
// Same for the `RootState` type
export type RootState = ReturnType<typeof store.getState>