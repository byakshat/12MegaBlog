import React,{useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {login as authLogin} from '../store/authSlice'
import {Button,Input,Logo} from "./index"
import {useDispatch} from "react-redux"
import authService from "../appwrite/auth"
import {useForm} from "react-hook-form"

function Login() {
    const navigate=useNavigate()
    const dispatch=useDispatch()
    const{register,handleSubmit}=useForm()
    const [error,setError]=useState("")

    const login=async(data)=>{
    setError("")
    try{
   const session= await authService.login(data)
   if(session){
const userData=await authService.getUser()
if(userData){
dispatch(authLogin(userData))
navigate("/")
}
   }
    }
    catch(error){
    setError(error.message)
    }
    }
  return (
    <div className='flex w-full items-center justify-center py-10'>
      <div className="mx-auto w-full max-w-md rounded-xl border border-ink-100 bg-white p-10 shadow-sm">
        <div className="mb-4 flex justify-center">
          <Logo width="150px" />
        </div>
        <h2 className="text-center font-display text-2xl font-semibold text-ink-900">
          Sign in to your account
        </h2>
        <p className="mt-2 text-center text-sm text-ink-500">
          Don&apos;t have an account?&nbsp;
          <Link to="/signup" className="font-medium text-moss-600 hover:underline">
            Sign up
          </Link>
        </p>
        {error && <p className="mt-6 text-center text-sm text-brick-500">{error}</p>}
        <form onSubmit={handleSubmit(login)} className="mt-8">
          <div className="space-y-5">
            <Input
              label="Email"
              placeholder="Enter your email"
              type="email"
              {...register("email", {
                required: true,
                validate: {
                  matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                    "Email address must be a valid address",
                }
              })}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: true,
              })}
            />
            <Button type="submit" className="w-full">
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login