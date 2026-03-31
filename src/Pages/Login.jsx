import React from 'react'
import img from '../assets/Images/movie-bg.jpg'
import { useState } from "react";
import API from "../Services/authServices";
import { useNavigate } from "react-router-dom";

const Login = () => {


  
 const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await API.post("/auth/login", form);

    localStorage.setItem("token", res.data.token);
    navigate("/home");
  };


  return (
    <div className="login">
        <div className="login-a">
          <img src={img} alt="" />
        </div>
        <div className="login-b">
          <input type="email" placeholder='Enter your E-mail' onChange={(e)=>setForm({...form,email:e.target.value})}/>
          <input type="password" placeholder='Enter Your Password' onChange={(e)=>setForm({...form,password:e.target.value})}/>
          <div className="login-b-a"><a href="">Forgot Password?</a></div>
          <button onClick={handleSubmit}>Login</button>
          <div className="login-b-b">Didn't have a accout <a href="/register"> Sign up</a></div>
        </div>
    </div>
  )
}

export default Login