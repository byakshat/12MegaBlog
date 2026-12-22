import { useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import authService from "../../appwrite/auth"
import { logout } from "../../store/authSlice"

function LogoutBtn() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)

  const logoutHandler = async () => {
    setBusy(true)
    try {
      await authService.logout()
    } catch (error) {
      // the session may already be gone on the server; log out locally either way
      console.warn("logout failed", error)
    }
    dispatch(logout())
    navigate("/")
  }

  return (
    <button
      type="button"
      disabled={busy}
      onClick={logoutHandler}
      className="flex min-h-[44px] items-center rounded-full px-3.5 text-[15px] font-medium text-ink-soft transition-colors hover:text-danger disabled:opacity-60"
    >
      {busy ? "Logging out…" : "Log out"}
    </button>
  )
}

export default LogoutBtn
