import React from 'react'
import { useState } from 'react'
import { FaEye, FaEyeSlash } from "react-icons/fa";



const SignUp = () => {
   let [name, setName] = useState("");
   let [email, setEmail] = useState("");
   let [password, setPassword] = useState("");
   let [showPassword, setShowPassword] = useState(false);
   let [confirmPassword, setConfirmPassword] = useState("");
   let [showConfirmPassword, setShowConfirmPassword] = useState(false);

   function handleSignUp (e) {
       e.preventDefault();

       if (!name.trim() && !email.trim() && !password.trim() && !confirmPassword.trim()) {
          alert("Please Fill The Form!");
          return;
       }

       if (!name.trim()) {
        alert("Please enter your name");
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
      if (password.length < 6) {
        alert("Password must be at least 6 characters!");
        return;
      }
      

      if (!confirmPassword.trim()) {
        alert("Please confirm your password");
        return;
      }
  
      if (password !== confirmPassword) {
        alert("Passwords do NOT match!");
        return;
      }
  
      function toTitleCase(str) {
        return str
          .toLowerCase()
          .split(" ")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
      }
    
      let fixedName = toTitleCase(name);
       
       
    let users = JSON.parse(localStorage.getItem("users")) || [];

       let isExist = users.find((u) => u.email === email);

       if (isExist) {
        alert("Email already exists!");
        return;
       }


       let userData ={
        name: fixedName,
        email,
        password
       }
      
       users.push(userData);

       localStorage.setItem("users", JSON.stringify(users));

       alert("Sign Up Successful!")

       setName("");
       setEmail("");
       setPassword("");
       setConfirmPassword("");
   };

    return (
        
            <div className="w-full h-full flex justify-center items-center">
                <form onSubmit={handleSignUp}
                 className="md:w-[30%] md:h-[450px] flex flex-col justify-center items-center gap-2 relative bg-white rounded-3xl"
                >
                    <h1 className="md:text-4xl pb-5">Sing Up</h1>
                    <p className="pr-79">Name:</p> 
                    <input className="border-1 md:w-[90%] px-2 py-1 rounded-[10px]"
                     type="name"
                     placeholder="Enter Your Name"
                     value={name}
                     onChange={(e) => setName(e.target.value)}/>
                     <p className="pr-80">Email:</p>
                    <input className="border-1 md:w-[90%] px-2 py-1 rounded-[10px]"
                     type="email"
                     placeholder="Enter Your Email"
                     name="email"
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}/>
                     <p className="pr-73">Password:</p>
                    <input className="relative border-1 md:w-[90%] px-2 py-1 rounded-[10px]"
                    placeholder="Enter Your Password"
                     type={showPassword ? "text" : "password"}
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}/>
                    <span
                      className="absolute md:right-7.5 md:top-71 cursor-pointer"
                      onClick={() => setShowPassword(!showPassword)}
                     >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>

                     <p className="pr-57">Confirm Password:</p> 
                    <input
                      className="relative border-1 md:w-[90%] px-2 py-1 rounded-[10px]"
                      placeholder="Enter Your Confirm Password"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <span
                      className="absolute md:right-7.5 md:top-89.5 cursor-pointer"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                     >
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </span>

                    <button className="border-1 md:w-[90%] px-2 py-1 bg-[#0e64d1] text-white md:text-xl rounded-[10px]">SignUp</button>
                    
                </form>
            </div>
        
    )
}

export default SignUp
