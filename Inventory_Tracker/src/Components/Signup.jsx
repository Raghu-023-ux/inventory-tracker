import React from "react";
import { Link } from "react-router-dom";
import NavBar from "./NavBar";
function Signup(){
  return( 
  <>
  <NavBar/>
<div  className="min-h-screen flex items-center justify-center bg-gray-100">
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
    <h1 className="font-bold text-3xl  text-center mb-6" >Sign up</h1>
    <p className="font-light text-2xl text-center mb-8">Sign up to continue</p>

    <form >
        <label htmlFor="name"  className="block mb-1 font-medium">Name :</label>
        <input type="text" id="name" className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>
        <br />
        <label htmlFor="email"  className="block mb-1 font-medium">Email:</label>
        <input type="text" id="email" className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>
        <br />
        <label htmlFor="password" className="block mb-1 font-medium">Password:</label>
        <input type="text" id="password" className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>
        <br />
      
      <div>
        <input type="Submit" value="Sign up" className="w-full  block mt-3 font-bold text-center mb-2 bg-green-500 py-2 rounded-lg"/>
      </div>
      <div>
        <label htmlfor="rememberme" className="flex items-center gap-2 mb-4"><span>Remember me</span></label>
        <input type="checkbox" id="rememberme" value="yes" className="bg-blue-600 gap-2 text-white py-2 rounded-lg cursor-pointer hover:bg-blue-700"/>
      </div>
      <div>
        Already have an acount?{" "}
          <Link to="/signIn">Sign In</Link>
      </div>

    </form>
    

  </div>
</div>

  </>
  );
}

export default Signup;