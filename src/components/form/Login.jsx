import React from 'react'
import { useState } from 'react'
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router-dom'

const login = () => {
    let [email, setEmail] = useState("");
   let [password, setPassword] = useState("");
   let [showPassword, setShowPassword] = useState(false);

   function handleSignIn (e) {
    e.preventDefault();

    if (!email.trim() && !password.trim()) {
        alert("Please Fill The Form!")
        return;
    }

    if (!email.trim()) {
        alert("Please enter your email");
        return;
    }
  
    if (!password.trim()) {
        alert("Please enter your password");
        return;
    }
  
    let users = JSON.parse(localStorage.getItem("users")) || [];
    
    let user = users.find((u) => u.email === email);
    
    if (!user) {
        alert("Email not found!");
        return; 
    }

    if (user.password !== password) {
        alert("Wrong password!");
        return; 
    }

    alert("Login Successful!");

    setEmail("");
    setPassword("");

   }
    return (
        <div>
            <div className="w-full h-full flex justify-center items-center  ">
            <form onSubmit={handleSignIn}
            className="md:w-[30%] md:h-[400px] flex flex-col justify-center items-center gap-3 relative bg-white rounded-3xl"
            >
              <h1 className="md:text-4xl pb-5">Sign In</h1>  
              <p className="pr-78">Email:</p>
             <input className="border-1  md:w-[90%] px-2 py-1 rounded-[10px]"
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}/>
              <p className="pr-70">Password:</p>
             <input className="relative border-1 md:w-[90%] px-2 py-1 rounded-[10px]"
             placeholder="Enter Your Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}/>

              <span
                  className="absolute md:right-7.5 md:top-61 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>

             <button  className="border-1 md:w-[90%] px-2 py-1 bg-[#0e64d1] text-white md:text-xl rounded-[10px]">LogIn</button>
             <div className="flex gap-2">
              <p>Creat an account</p>
              <Link to="/sigup">
               <button>SignUp</button>
              </Link>
             </div>
            </form>
        </div>
        </div>
    )
}

export default login
