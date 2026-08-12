import React from "react";
import { Link } from "react-router-dom";
import NavBar from "./NavBar";
function SignIn(){
  return( 
  <>
  <NavBar/>
<div  className="min-h-screen flex items-center justify-center bg-gray-100">
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
    <h1 className="font-bold text-3xl  text-center mb-6" >Welcome back </h1>
    <p className="font-light text-2xl text-center mb-8">Login to continue</p>

    <form >
        <label htmlFor="email"  className="block mb-1 font-medium">Email:</label>
        <input type="text" id="email" className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>
        <br />
        <label htmlFor="password" className="block mb-1 font-medium">Password:</label>
        <input type="text" id="password" className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>
        <br />
      
      <div>
        <input type="Submit" value="Sign In" className="w-full  block mt-3 font-bold text-center mb-2 bg-green-500 py-2 rounded-lg"/>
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