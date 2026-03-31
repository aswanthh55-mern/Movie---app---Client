import React from 'react'
import img from '../assets/Images/movie-bg.jpg'
import { useState } from 'react';
import API from "../Services/authServices";
import { useNavigate } from 'react-router-dom';



const Register = () => {

    const API_URL = import.meta.env.VITE_BACKEND_URL;    


  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  console.log(form);
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/auth/register", form);
    alert("Registered Successfully");
    navigate("/");
  };


    return (
        <div className="register">
            <div className="register-b">
                <input type="text" placeholder='Enter your name'  onChange={(e)=>setForm({...form,name:e.target.value})}/>
                <input type="email" placeholder='Enter your E-mail'  onChange={(e)=>setForm({...form,email:e.target.value})}/>
                <input type="password" placeholder='Enter Your Password'  onChange={(e)=>setForm({...form,password:e.target.value})}/>
                <div className="login-b-a"><a href="">Forgot Password?</a></div>
                <button onClick={handleSubmit}>Register</button>
                <div className="login-b-b">Already have a accout <a href="/"> Login</a></div>
            </div>
            <div className="register-a">
                <img src={img} alt="" />
            </div>
        </div>
    )
}

export default Register