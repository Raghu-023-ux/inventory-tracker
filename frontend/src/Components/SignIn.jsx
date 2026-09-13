import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Navigate ,useNavigate} from "react-router-dom";
import NavBar from "./NavBar";
function SignIn(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

    const handleSubmit = async (event)=>{
      event.preventDefault();
    const formData ={
      email,
      password,
    }
    try {
      const response = await fetch("http://localhost:5000/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      console.log("JWT token : ",data.token)

      if (!response.ok) {
        alert(data.message);
        return;
      }

      localStorage.setItem("token", data.token);
      console.log(localStorage.getItem("token"));

      navigate("/welcome");

    } catch (error) {
      console.log("Signin request failed:", error);
    }
  };
  
  return( 

  <>
  <NavBar/>
<div  className="min-h-screen flex items-center justify-center bg-gray-100">
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
    <h1 className="font-bold text-3xl  text-center mb-6" >Welcome back </h1>
    <p className="font-light text-2xl text-center mb-8">Login to continue</p>

    <form onSubmit={handleSubmit}>
        <label htmlFor="email"  className="block mb-1 font-medium">Email:</label>
        <input type="email" id="email" value = {email} onChange={(e)=>setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>
        <br />
        <label htmlFor="password" className="block mb-1 font-medium">Password:</label>
        <input type="password" id="password" value = {password} onChange={(e)=>setPassword(e.target.value)}className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>
        <br />
      
      <div>
        <input type="submit" value="Sign In" className="w-full  block mt-3 font-bold text-center mb-2 bg-green-500 py-2 rounded-lg"/>
      </div>
      <div>
        Don't have an acount?{" "}
          <Link to="/signup">Sign Up</Link>
      </div>

    </form>
    

  </div>
</div>

  </>
  );
}

export default SignIn;