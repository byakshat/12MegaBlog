import { useSelector } from "react-redux"
import { Navigate, useLocation } from "react-router-dom"

export default function Protected({ children, authentication = true }) {
  const loggedIn = useSelector((state) => state.auth.status)
  const location = useLocation()

  if (authentication && !loggedIn) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  if (!authentication && loggedIn) {
    return <Navigate to={location.state?.from || "/"} replace />
  }
  return children
}
