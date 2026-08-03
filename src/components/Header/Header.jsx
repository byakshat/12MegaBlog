import React from 'react'
import {Container,Logo,LogoutBtn} from '../index'
import {Link} from 'react-router-dom'
import { useSelector } from 'react-redux'
import {useNavigate} from 'react-router-dom'

function Header() {
  const authStatus=useSelector((state)=>state.auth.status)
  const navigate=useNavigate()
 const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true
    }, 
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
  },
  {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
  },
  {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
  },
  {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
  },
  ]
  return (
    <header className='sticky top-0 z-20 border-b border-ink-100 bg-paper/90 py-3 backdrop-blur'>
      <Container>
        <nav className='flex items-center'>
          <Link to="/" className="mr-6">
            <Logo width='150px' />
          </Link>
          <ul className='ml-auto flex items-center gap-1'>
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.slug)}
                    className='inline-block rounded-full px-4 py-2 text-sm font-medium text-ink-700 duration-150 hover:bg-ink-100 hover:text-ink-900'
                  >
                    {item.name}
                  </button>
                </li>
              ) : null
            )}
            {authStatus && (
              <li className="ml-1">
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  )
}

export default Header