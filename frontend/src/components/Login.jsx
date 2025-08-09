import React, { useState } from 'react';
import axios from '../axiosConfig.js';
import { Link, useNavigate } from "react-router-dom";
import './Login.css'


export default function Login() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [message, setMessage] = useState("");
    const navigate = useNavigate();


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post('/auth/login', form);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/dashboard');
        }
        catch (err) {
            setMessage(err.response?.data?.message || "Login failed");
            // setMessage(err.response?.data?.message);
        }
    }

    return (
        <>
            <div>
                <form onSubmit={handleSubmit}>
                    <h1 className='title'>Login</h1>
                    <hr className='breaker' />
                    <p> Email : <input name="email" placeholder='Enter Email' onChange={handleChange} className='email-input input' required/> </p>
                    <p> Password : <input name='password' placeholder='Enter Password' type='password' onChange={handleChange} className='pass-input input' required/> </p>
                    <button type='submit' className='login-btn'>Login</button>
                    <p className='toregister'>
                        <Link to='/register'>Click to Register</Link></p>
                </form>
                <p>{message}</p>
            </div>
        </>
    )
}
