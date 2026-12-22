import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { Outlet, ScrollRestoration } from "react-router-dom"
import authService from "./appwrite/auth"
import { login, logout } from "./store/authSlice"
import { missingConfig } from "./conf/conf"
import { Footer, Header } from "./components"
import { Message, Spinner } from "./components/Status"

function App() {
  const [loading, setLoading] = useState(missingConfig.length === 0)
  const dispatch = useDispatch()

  useEffect(() => {
    if (missingConfig.length > 0) return
    authService
      .getCurrentUser()
      .then((user) => dispatch(user ? login(user) : logout()))
      .catch(() => dispatch(logout()))
      .finally(() => setLoading(false))
  }, [dispatch])

  if (missingConfig.length > 0) {
    return (
      <Message
        title="Setup needed"
        text={`These settings are missing from the .env file: ${missingConfig.join(", ")}`}
      />
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">{loading ? <Spinner /> : <Outlet />}</main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

export default App
