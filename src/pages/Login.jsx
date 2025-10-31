import React, { useState } from 'react'

const Login = () => {

    // login information useState
    const [email, setEmail] = useState('')
    const [password, setPassword] = usestate('')

    


  return (
    <div className='h-screen w-full'>
        <div className='h-full w-full bg-neutral-800'>
            <div className='h-full w-full flex justify-center items-center'>
                <div className='w-[350px] h-auto bg-neutral-100 shadow-lg rounded p-5'>
                    <div className='text-2xl font-bold'>
                        Welcome Back
                    </div>
                    <div className='text-sm  pt-2 text-neutral-400'>
                        Please enter your details
                    </div>

                    {/* Login Form Starts Here */}
                    <form className='pt-2'>
                        <div className='text-sm py-2'>
                            Email Address
                        </div>
                        <input type="text" className='outline-none w-full border-2 border-neutral-200 text-md p-2 rounded shadow-sm/5'/>
                        <div className='text-sm py-2'>
                            Password
                        </div>
                        <input type="text" className='outline-none w-full border-2 border-neutral-200 text-md p-2 rounded shadow-sm/5'/>
                        <button className='w-full text-center bg-purple-800 my-4 py-2 rounded text-white'>
                            Sign in
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login