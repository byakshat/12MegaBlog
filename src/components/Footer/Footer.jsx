import { Link } from "react-router-dom"
import Container from "../container/Container"
import Logo from "../Logo"

function Footer() {
  const year = new Date().getFullYear()
  const linkClass = "flex min-h-[44px] items-center text-white hover:text-sun"

  return (
    <footer className="bg-ink py-8 text-white">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <Logo variant="dark" />
          <p className="text-sm text-[#cfcbe6]">&copy; {year} MegaBlog. Built with React and Appwrite.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 text-sm font-medium">
          <Link className={linkClass} to="/">
            Home
          </Link>
          <Link className={linkClass} to="/add-post">
            Write
          </Link>
          <a
            className={linkClass}
            href="https://github.com/byakshat/12MegaBlog"
            target="_blank"
            rel="noreferrer"
          >
            Source code
          </a>
        </nav>
      </Container>
    </footer>
  )
}

export default Footer
