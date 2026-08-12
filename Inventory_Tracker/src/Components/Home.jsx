import React from "react";
import { Link, Links,useNavigate } from "react-router-dom";
import NavBar from "./NavBar";

function Home(){
  const navigate= useNavigate();
  return(
    <>
      <NavBar/>
      <div className="w-full px-8 py-4 flex flex-col items-center justify-between bg-white ">                      
         <p className=" text-cyan-500 p-8 rounded-xl relative left- mt-20 shadow-lg w-80 max-w-md mb-5 text-shadow-blue-400 items-center">"The ultimate inventory partner built for small and medium-sized shops. Our smart tracker gives you total control over your stock in real time, from automated quantity counts to instant alerts for expiring items. Stop letting profits slip away—easily identify slow-moving products to optimize your shelves, eliminate dead stock, and make data-driven decisions that grow your business."</p>   
         <h2>Let's get started </h2> 
         <button onClick={()=> navigate("/signup")} >Continue</button>  
         </div>
    </>
  );

}

export default Home;