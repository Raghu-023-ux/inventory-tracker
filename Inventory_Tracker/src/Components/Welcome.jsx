import React, { useContext } from "react"; 
import { UserContext } from "./context/userContext"; 
import { useNavigate } from "react-router-dom"; 
import { Link } from "react-router-dom"; 


function Welcome() { 
  const { user } = useContext(UserContext); 
  const navigate = useNavigate(); 

  if (!user) { 
    return ( 
      <div className="p-8 text-center"> 
        <h1 className="text-2xl font-bold mb-4">No user data found!</h1> 
        <Link to="/signup" className="text-blue-500 underline">Go back to Sign Up</Link> 
      </div> 
    ); 
  } 

  return ( 
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4"> 
      <div className="flex flex-col md:flex-row gap-6 max-w-2xl w-full items-start justify-center">
        
        <div className="bg-white p-8 rounded-xl shadow-lg flex-1 w-full"> 
          <h1 className="font-bold text-3xl text-center mb-6 text-gray-800">
            Welcome , {user.userName}
          </h1> 
          
          <div className="space-y-3 text-base bg-gray-50 p-4 rounded-lg border border-gray-200"> 
            <p><strong className="text-gray-600">Name:</strong> {user.userName}</p> 
            <p><strong className="text-gray-600">Email:</strong> {user.email}</p> 
            <p><strong className="text-gray-600">Password:</strong> {user.password}</p> 
          </div> 
        </div> 

        <div className="flex flex-col gap-3 w-full mt-13  md:w-48 shrink-0"> 
          <button 
            onClick={() => navigate("/create")} 
            className="w-full py-3 bg-orange-600 text-white font-medium text-sm rounded-lg shadow-md hover:bg-orange-700 transition-colors duration-200"
          > 
            Create Sheet 
          </button> 
          
          <button 
            onClick={() => navigate("/update")} 
            className="w-full py-3 bg-gray-600 text-white font-medium text-sm rounded-lg shadow-md hover:bg-gray-700 transition-colors duration-200"
          > 
            Update Sheet 
          </button> 
          
          <button 
            onClick={() => navigate("/view")} 
            className="w-full py-3 bg-green-600 text-white font-medium text-sm rounded-lg shadow-md hover:bg-green-700 transition-colors duration-200"
          > 
            View Sheet 
          </button> 
        </div> 

      </div>
    </div> 
  ); 
} 

export default Welcome;
