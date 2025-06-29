// import all the necessary modules and types, including react,hooks, and react-router-dom
import React from 'react';
import { useNavigate } from 'react-router-dom';

// Import the necessary hooks from the app store
import { useAppSelector, useAppDispatch } from '@/app/hooks';
// Import the login action and the AuthState interface
import { userLoggedIn } from './authSlice';
import { selectAllUsers,checkUsernameIsExisted } from '@/features/users/usersSlice';

// Import the HTMLElements interface from the interface file
import type { LoginPageFromElements } from './interface';

// Create the LoginPage component
export const LoginPage = () => {
    // Get the `dispatch` method from the store
    const dispatch = useAppDispatch();
    // Get all the user from the storage
    const users = useAppSelector(selectAllUsers);
    const navigate = useNavigate()
    
    // Get the Redux state once at the top level
    //const state = useAppSelector(state => state);
    // Create a function that checks username existence using the current state
   //const checkUser = (username: string) => checkUsernameIsExisted(state, username);

    // Create a callback function to handle from login button click
    function handleLoginSubmit(e: React.FormEvent<LoginPageFromElements>) {
        // Prevent server submission, which would cause a page reload
        e.preventDefault();

        const form = e.currentTarget;
        const username = form.elements.username.value;

        // Find the user with the matching username and password
        //const user = useAppSelector(state => checkUsernameIsExisted(state, username));
        const user = users.find(u => u.username === username);
        //const user = checkUser(username);
        
        if (user) {
            // Dispatch the userLoggedIn action with the user object
            dispatch(userLoggedIn(user.id));
            // Navigate to the home page after successful login
            navigate('/posts')
        } else {
            alert('Invalid username or password');
        }
    }

    // create a drowndown list of users
    const usersOptions = users.map(user => (
        <option key={user.id} value={user.username}>
            {user.name}
        </option>
    ));

    // create a section containing the login form, then return this section for rendering
    return (
    <section>
      <h2>Welcome to Tweeter!</h2>
      <h3>Please log in:</h3>
      <form onSubmit={handleLoginSubmit}>
        <label htmlFor="username">User:</label>
        <select id="username" name="username" required>
          <option value=""></option>
          {usersOptions}
        </select>
        <button>Log In</button>
      </form>
    </section>
    );

}