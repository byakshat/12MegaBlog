import React from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth'
import {logout} from '../../store/authSlice'

function LogoutBtn() {
    const dispatch = useDispatch()
    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
        })
    }
  return (
    <button
      className='inline-block rounded-full border border-ink-100 px-4 py-2 text-sm font-medium text-ink-700 duration-150 hover:border-brick-500 hover:text-brick-500'
      onClick={logoutHandler}
    >
      Logout
    </button>
  )
}

export default LogoutBtn