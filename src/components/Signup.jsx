import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { useForm } from "react-hook-form"
import authService from "../appwrite/auth"
import { login } from "../store/authSlice"
import { friendlyError } from "../lib/errors"
import AuthCard from "./AuthCard"
import Button from "./Button"
import Input from "./Input"
import { ErrorBanner } from "./Status"

function Signup() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()
  const [error, setError] = useState("")
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  const create = async (data) => {
    setError("")
    try {
      await authService.createAccount({ ...data, name: data.name.trim() })
      const user = await authService.getCurrentUser()
      if (!user) throw new Error("Account created. Please log in.")
      dispatch(login(user))
      navigate(location.state?.from || "/", { replace: true })
    } catch (err) {
      setError(friendlyError(err))
    }
  }

  return (
    <AuthCard
      title="Create your account"
      footer={
        <>
          Already have one?{" "}
          <Link to="/login" state={location.state} className="font-bold text-brand hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(create)} noValidate className="mt-8 flex flex-col gap-5">
        <ErrorBanner>{error}</ErrorBanner>
        <Input
          label="Full name"
          autoComplete="name"
          error={errors.name?.message}
          {...register("name", {
            validate: (value) => value.trim().length > 0 || "Enter your name.",
            maxLength: { value: 60, message: "Name is too long." },
          })}
        />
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
          autoComplete="new-password"
          hint="At least 8 characters."
          error={errors.password?.message}
          {...register("password", {
            required: "Choose a password.",
            minLength: { value: 8, message: "Password must be at least 8 characters." },
          })}
        />
        <Button type="submit" disabled={isSubmitting} className="mt-1 w-full">
          {isSubmitting ? "Creating account…" : "Create account"}
        </Button>
      </form>
    </AuthCard>
  )
}

export default Signup
