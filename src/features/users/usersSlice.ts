// Import the necessary functions and types from Redux tookit
import { createSlice, nanoid, PayloadAction } from '@reduxjs/toolkit';

// Import the RootState type from the store 
import type { RootState } from '@/app/store';

// Import the User type from the interface file
import type { User } from './interface';
// Import the selectCurrentUsername selector from the authSlice
import { selectCurrentUsername } from '@/features/auth/authSlice'

// Initial state for the users slice for testing purposes
const initialUsersState: User[] = [
    { id: '1', name: 'John Doe', username: 'johndoe', email: 'johndoe@gmai.com' },
    { id: '2', name: 'Jane Smith', username: 'janesmith', email: 'janesmith@gmail.com' },
    { id: '3', name: 'Michael Johnson', username: 'michaeljohnson', email: 'michaeljohnson@gmail.com' },
];

// Create the users slice
const usersSlice = createSlice({
    name: 'users',
    initialState: initialUsersState,
    reducers: {}}
);

// Export the users reducer
export default usersSlice.reducer;

// Export all the users from the state
export const selectAllUsers = (state: RootState) => state.users;

// Export a selector to get a user by ID
export const selectUserById = (state: RootState, userId: string | null) => state.users.find( user => user.id === userId );

// Export a selector to get the current user
export const selectCurrentUser = (state: RootState) => {

    const currentUsername = selectCurrentUsername(state)
    console.log('selectCurrentUser called->',currentUsername);
    return selectUserById(state, currentUsername)
}

// Check the username and return the user object if it exists
export const checkUsernameIsExisted = (state: RootState, username: string | null) => state.users.find(user => user.username === username);