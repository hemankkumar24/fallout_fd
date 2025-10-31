import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom';
 
const Login = () => {

    const navigate = useNavigate();

    // login information useState
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // login submit handler
    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        try
        {
            const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/login`, {
                email: email,
                password: password,
            });
            
            //console.log(response.data) // if success

            // this stores all the information about the participant
            const participant = response.data.participant;
            
            // setting information in local storage
            localStorage.setItem("participant", JSON.stringify(participant));
            localStorage.setItem("team_id", participant.id);

            // temporary alert system
            alert('Login Successful');

            navigate('/dashboard')
        }
        catch (error)
        {
            console.log(error);
        }
    }
 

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
                    <form onSubmit={handleLoginSubmit} className='pt-2'>
                        <div className='text-sm py-2'>
                            Email Address
                        </div>
                        <input type="text" className='outline-none w-full border-2 border-neutral-200 text-md p-2 rounded shadow-sm/5' value={email} onChange={ (e) => { setEmail(e.target.value); } }/>
                        <div className='text-sm py-2'>
                            Password
                        </div>
                        <input type="text" className='outline-none w-full border-2 border-neutral-200 text-md p-2 rounded shadow-sm/5'
                        value={password}
                        onChange={ (e) => { setPassword(e.target.value); } }/>
                        <button className='w-full text-center bg-purple-800 my-4 py-2 rounded text-white hover:bg-purple-700 cursor-pointer'>
                            Sign in
                        </button>
                    </form>
                    {/* Login Form Ends Here */}
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login