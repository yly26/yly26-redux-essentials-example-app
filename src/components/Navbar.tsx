import React from 'react'
import { Link } from 'react-router-dom'

import { useAppSelector, useAppDispatch } from '@/app/hooks'
// Import the current user from to get the current user
import { selectCurrentUser } from '@/features/users/usersSlice'
import { UserIcon } from './UserIcon'
import { userLoggedOut } from '@/features/auth/authSlice'

export const Navbar = () => {
  // Get the dispatch function from the store
  const dispatch = useAppDispatch()
  // Get the current user from the store
  const user = useAppSelector(selectCurrentUser)
  
  const isLoggedIn = !!user

  let navContent: React.ReactNode = null
  console.log('user', user, 'isLoggedIn', isLoggedIn)

  if (isLoggedIn) {
    const onLogoutClicked = () => {
      dispatch(userLoggedOut())
    }

    navContent = (
      <div className="navContent">
        <div className="navLinks">
          <Link to="/posts">Posts</Link>
        </div>
        <div className="userDetails">
          <UserIcon size={32} />
          {user.name}
          <button className="button small" onClick={onLogoutClicked}>
            Log Out
          </button>
        </div>
      </div>
    )
  }

  return (
    <nav>
      <section>
        <h1>Redux Essentials Example</h1>
        {navContent}
      </section>
    </nav>
  )
}
