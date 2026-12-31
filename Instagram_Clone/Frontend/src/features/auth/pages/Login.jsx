import React from 'react'
import { Link } from 'react-router'
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router'


const Login = () => {

    const { user, loading, handleLogin} = useAuth()

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()

    if(loading){
        return (
            <h1>Loading...</h1>
        )
    }

    function handleSubmit(e){
        e.preventDefault()
        handleLogin(username, password)
        .then(res=>{
            console.log(res)
            navigate("/")  // like home page or any other page 
        })

    }

    return (
        <main className='h-screen flex justify-center items-center w-full'>
            <div className="form-container flex flex-col gap-3 h-fit min-w-[400px]">
                <h1 className='text-4xl font-bold'>Log In</h1>
                <form onSubmit={handleSubmit} className='flex flex-col gap-3'>
                    <input
                    onInput={(e)=> {setUsername(e.target.value)}}                   
                    className='bg-white text-black border-none outline-none px-2 py-3 w-full rounded-2xl' type="text" name='username' placeholder='Enter Username' required />
                    <input
                    onInput={(e)=> {setPassword(e.target.value)}}
                     className='bg-white text-black border-none outline-none px-2 py-3 w-full rounded-2xl' type="password" name="password" placeholder='Enter Password' required />
                    <button className='border-none outline-none px-2 py-3 w-full rounded-2xl bg-red-600 text-blue-50 cursor-pointer hover:bg-green-600 active:scale-110' type="submit">LogIn</button>
                </form>
                <p>Don't have an account? <Link to="/register" className='text-blue-300'>Sign Up</Link></p>

            </div>
        </main>
    )
}

export default Login
