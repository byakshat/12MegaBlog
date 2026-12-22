import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { useForm } from "react-hook-form"
import { login as authLogin } from "../store/authSlice"
import authService from "../appwrite/auth"
import { friendlyError } from "../lib/errors"
import AuthCard from "./AuthCard"
import Button from "./Button"
import Input from "./Input"
import { ErrorBanner } from "./Status"

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()
  const [error, setError] = useState("")
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  const login = async (data) => {
    setError("")
    try {
      await authService.login(data)
      const user = await authService.getCurrentUser()
      if (!user) throw new Error("Could not log you in. Please try again.")
      dispatch(authLogin(user))
      navigate(location.state?.from || "/", { replace: true })
    } catch (err) {
      setError(friendlyError(err))
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      footer={
        <>
          New here?{" "}
          <Link to="/signup" state={location.state} className="font-bold text-brand hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(login)} noValidate className="mt-8 flex flex-col gap-5">
        <ErrorBanner>{error}</ErrorBanner>
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email", {
            required: "Enter your email.",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "That email does not look right." },
          })}
        />
        <Input
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register("password", { required: "Enter your password." })}
        />
        <Button type="submit" disabled={isSubmitting} className="mt-1 w-full">
          {isSubmitting ? "Logging in…" : "Log in"}
        </Button>
      </form>
    </AuthCard>
  )
}

export default Login
