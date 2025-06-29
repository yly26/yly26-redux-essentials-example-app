import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@/app/store";
// Import the rest types that we need, here is the AuthState
import type { AuthState } from "./interface";

// Initial state for the auth Slice
const initialAuthState: AuthState={
    isLoggedIn: false,
    username: null,
    userId: null
};

// create an inistance of AuthSlice  via createSlice, including the reducers
const authSlice = createSlice({
    name: 'auth',
    initialState: initialAuthState,
    reducers: {
        userLoggedIn( state, action: PayloadAction<string>){
            state.username = action.payload;
            state.isLoggedIn = true;
            console.log(`User ${action.payload} ${state.username} logged in`);
        },
        userLoggedOut( state) {
            state.isLoggedIn = false;
            state.username = null;
        }
    }
});

// export all the authslice's actions that we created 
export const { userLoggedIn, userLoggedOut } = authSlice.actions;

// export the current authenticated user, which is the username is null and isLoggedIn is true
export const selectCurrentUsername = (state: RootState) => state.auth.username ;

// export the authSlice reducer
export default authSlice.reducer;