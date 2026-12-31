import React, { useState } from 'react'
import { Link } from 'react-router'
import axios from 'axios'


const Register = () => {

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    async function handleSubmit(e){
        e.preventDefault()


    }

    return (
        <main className='h-screen flex justify-center items-center w-full'>
            <div className="form-container flex flex-col gap-3 h-fit min-w-[400px]">
                <h1 className='text-4xl font-bold'>Sign Up</h1>
                <form className='flex flex-col gap-3' onSubmit={handleSubmit}>
                    <input 
                    onInput={(e)=> {setUsername(e.target.value)}}
                    className='bg-white text-black border-none outline-none px-2 py-3 w-full rounded-2xl' type="text" name='username' placeholder='Enter Username' />
                    <input 
                    onInput={(e)=> {setEmail(e.target.value)}}
                    className='bg-white text-black border-none outline-none px-2 py-3 w-full rounded-2xl' type="email" name='email' placeholder='Enter Email' required />
                    <input 
                    onInput={(e)=> {setPassword(e.target.value)}}
                    className='bg-white text-black border-none outline-none px-2 py-3 w-full rounded-2xl' type="password" name="password" placeholder='Enter Password' required />
                    <button className='border-none outline-none px-2 py-3 w-full rounded-2xl bg-red-600 text-blue-50 cursor-pointer hover:bg-green-600 active:scale-110' type="submit">LogIn</button>
                </form>
                <p>Already  have an account? <Link to="/login" className='text-blue-300'>Log In</Link></p>
            </div>
        </main>
    )
}

export default Register
