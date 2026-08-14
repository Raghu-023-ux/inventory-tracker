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
          <div class="flex flex-col sm:flex-row gap-4 w-full max-w-xl">
            <div class="flex items-center gap-2">

            <button 
              onClick={() => Navigate("/signIn")} 
              className="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-medium text-xs rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors duration-200"
            > Sign In </button> 

            <button 
              onClick={() => Navigate("/signup")} 
              className="px-3 py-1.5 bg-transparent border border-gray-300 hover:border-gray-400 text-gray-700 font-medium text-xs rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-gray-400 transition-colors duration-200"
            >Sign Up </button> 

            <button 
                onClick={() => Navigate("/features")} 
                className="px-3 py-1.5 bg-white border border-gray-300 text-[#007A33] font-medium text-sm rounded-none shadow-sm hover:bg-gray-50 transition-colors duration-200"
              >Features </button>
</div>

</div>

  </nav>

</div>

    </> 
  )

}

export default NavBar;