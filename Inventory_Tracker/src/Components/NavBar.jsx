import React from "react";
import { Link,useNavigate } from "react-router-dom";
import Home from "./Home";
function NavBar(){
  const Navigate=useNavigate();
  return(
    <>
      <div className="w-full px-8 py-4 flex items-center justify-between bg-white shadow-md">

      <div className="flex items-center gap-3">
      <div className="w-10 h-10 flex items-center justify-center rounded-lg  bg-indigo-600 text-white font-bold text-xl">
      IT
      </div>

      <button onClick={()=>Navigate("/home")}>
        <h2 className="text-xl font-bold text-gray-800">
          Inventory Tracker
        </h2>
      </button>
  </div>


  <nav className="flex items-center gap-8">
    <Link
      to="/signup"
      className="text-gray-700 font-medium hover:text-indigo-600 transition-colors duration-200"
    >
      Sign Up
    </Link>

    <Link
      to="/signin"
      className="text-gray-700 font-medium hover:text-indigo-600 transition-colors duration-200"
    >
      Sign In
    </Link>

    <Link
      to="/features"
      className="text-gray-700 font-medium hover:text-indigo-600 transition-colors duration-200"
    >
      Features
    </Link>
  </nav>

</div>

    </> 
  )

}

export default NavBar;