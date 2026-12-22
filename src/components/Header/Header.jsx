import { Link, NavLink } from "react-router-dom"
import { useSelector } from "react-redux"
import { Container, Logo, LogoutBtn } from "../index"
import buttonClass from "../../lib/buttonClass"

const navClass = ({ isActive }) =>
  `flex min-h-[44px] items-center rounded-full px-3.5 text-[15px] font-medium transition-colors hover:text-brand ${
    isActive ? "text-ink" : "text-ink-soft"
  }`

function Header() {
  const { status: loggedIn, userData } = useSelector((state) => state.auth)

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur">
      <Container>
        <nav aria-label="Main" className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
          <Link to="/" className="mr-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <Logo />
          </Link>
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          {loggedIn && (
            <NavLink to="/my-posts" className={navClass}>
              My posts
            </NavLink>
          )}
          <div className="ml-auto flex items-center gap-2">
            {loggedIn ? (
              <>
                <Link to="/add-post" className={buttonClass("primary")}>
                  Write
                </Link>
                <LogoutBtn />
                <span
                  title={userData?.name}
                  aria-label={`Logged in as ${userData?.name || "you"}`}
                  className="hidden h-10 w-10 items-center justify-center rounded-full bg-sun text-sm font-extrabold text-ink sm:flex"
                >
                  {(userData?.name || "?").charAt(0).toUpperCase()}
                </span>
              </>
            ) : (
              <>
                <NavLink to="/login" className={navClass}>
                  Log in
                </NavLink>
                <Link to="/signup" className={buttonClass("dark")}>
                  Sign up
                </Link>
              </>
            )}
          </div>
        </nav>
      </Container>
    </header>
  )
}

export default Header
