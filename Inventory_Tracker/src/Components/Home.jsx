import React from "react";
import { Link, Links,useNavigate } from "react-router-dom";
import NavBar from "./NavBar";

function Home(){
  const navigate= useNavigate();
  return(
    <>
      <NavBar/>                     
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <p className="max-w-2xl text-lg md:text-xl leading-relaxed text-cyan-600 bg-white p-8 rounded-2xl shadow-lg">
      "The ultimate inventory partner built for small and medium-sized shops.
      Our smart tracker gives you total control over your stock in real time,
      from automated quantity counts to instant alerts for expiring items.
      Stop letting profits slip away—easily identify slow-moving products to
      optimize your shelves, eliminate dead stock, and make data-driven
      decisions that grow your business."
      </p>

    <h2 className="mt-8 text-4xl font-bold text-gray-800">
    Let's get started
    </h2>

  <button
    onClick={() => navigate("/signup")}
    className="mt-5 px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all duration-200 "
  >
    Continue
  </button>

</div>


    </>
  );

}

export default Home;