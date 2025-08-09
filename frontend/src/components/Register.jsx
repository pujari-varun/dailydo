import React, { useState } from 'react';
import axios from "../axiosConfig";
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';

export default function Register() {

    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post("/auth/register", form);
            setMessage("Registration successful! You can login now");
            setTimeout(() => navigate("/"), 2000);

        } catch (err) {
            setMessage(err.response?.data?.message || "Error registering");
        }
    }

    return (
        <>
            <div>
                <form onSubmit={handleSubmit}>
                    <h1 className='title'>Register</h1>
                    <hr className='breaker' />
                    <div className="form-field">
                        <label htmlFor="name">Name:</label>
                        <input id="name" name="name" placeholder="Enter Name" onChange={handleChange} className="input" required/>
                    </div>

                    <div className="form-field">
                        <label htmlFor="email">Email:</label>
                        <input id="email" name="email" placeholder="Enter Email" onChange={handleChange} className="input" required/>
                    </div>

                    <div className="form-field">
                        <label htmlFor="password">Password:</label>
                        <input id="password" name="password" type="password" placeholder="Enter Password" onChange={handleChange} className="input" required/>
                    </div>
                    <button type='submit' className='register-btn'>Register</button>
                    <p className='tologin'>
                        Already Registered?<Link to='/'> Login</Link>

                    </p>
                </form>
                <p>{message}</p>
            </div>
        </>

    )

}