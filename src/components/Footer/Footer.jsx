import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink-800 py-10 text-ink-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <Logo width="150px" variant="dark" />
          <p className="text-sm text-ink-300">
            &copy; {year} MegaBlog. Built with React, Redux Toolkit &amp; Appwrite.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link className="text-ink-100 hover:text-marigold-400" to="/">
            Home
          </Link>
          <Link className="text-ink-100 hover:text-marigold-400" to="/all-posts">
            All Posts
          </Link>
          <Link className="text-ink-100 hover:text-marigold-400" to="/add-post">
            Add Post
          </Link>
          <a className="text-ink-100 hover:text-marigold-400" href="https://github.com/akshatsinghai6682-sketch/12MegaBlog" target="_blank" rel="noreferrer">
            Source Code
          </a>
        </nav>
      </div>
    </footer>
  )
}

export default Footer