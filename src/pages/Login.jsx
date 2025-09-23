import React, {useContext, useState} from 'react'
import { ShopContext } from './context/ShopContext'

const Login = () => {
    const {showUserLogin, navigate, setShowUserLogin} = useContext(ShopContext)
    const [state, setState] = useState("login")
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    const submitHandler = (event)=>{
        event.preventDefault()  
    }
  return (
    <div onClick={()=>setShowUserLogin(false)}className='fixed top-0 bottom-0 left-0 right-0 z-40 flex items-center text-sm text-gray-600 bg-black/50'>
        <form onSubmit={submitHandler} onClick={(e) => e.stopPropagation()} className='flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl
        border border-gray-200 bg-white'>
            <h3 className='bold-28 mx-auto mb-3'>
                <span className='capitalize text-secondary'>User </span>
                <span className='capitalize'>{state === "login" ? "Login" : "Register"}</span>
            </h3>
            {state === "Register" && (
                <div className='w-full'>
                    <p className='medium-14'>Name</p>
                    <input
                    type="text"
                    onChange={(e)=> setName(e.target.value)}
                    value={name}
                    placeholder='Enter your name'
                    className ='border border-gray-200 rounded w-full p-2 mt-1 outline-black/80'
                    required
                    />
                </div>
            )}
            <div className='w-full'>
                <p className='medium-14'>Email</p>
                <input
                type="email"
                onChange={(e)=> setEmail(e.target.value)}
                value={email}
                placeholder='Enter your email'
                className ='border border-gray-200 rounded w-full p-2 mt-1 outline-black/80'
                required
                />
            </div>
            <div className='w-full'>
                <p className='medium-14'>Password</p>
                <input
                type="password"
                onChange={(e)=> setPassword(e.target.value)}
                value={password}
                placeholder='Enter your password'
                className ='border border-gray-200 rounded w-full p-2 mt-1 outline-black/80'
                required
                />
            </div>
            {state === "Register" && (
                <div className='w-full'>
                    <p className='medium-14'>Confirm Password</p>
                    <input
                    type="password"
                    onChange={(e)=> setConfirmPassword(e.target.value)}
                    value={confirmPassword}
                    placeholder='Confirm your password'
                    className ='border border-gray-200 rounded w-full p-2 mt-1 outline-black/80'
                    required
                    />
                </div>
            )}
            <button type='submit' className='w-full bg-secondary text-white py-2 rounded mt-4 hover:bg-secondary/80 transition'> 
                {state === "login" ? "Login" : "Register"}
            </button>
            <p className='mt-4 text-center'>
                {state === "login" ? "Don't have an account?" : "Already have an account?"}
                <span
                onClick={()=> setState(state === "login" ? "Register" : "login")}
                className='text-secondary cursor-pointer ml-1 font-medium'
                >
                    {state === "login" ? "Register" : "Login"}
                </span>
            </p>
        </form>
    </div>
  )
}

export default Login