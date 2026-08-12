import { useState } from 'react'
import Signup from './Components/Signup'
import SignIn from './Components/SignIn';
import NavBar from './Components/NavBar';
import Home from './Components/Home';
import { BrowserRouter, Routes, Route ,Navigate, Router, } from "react-router-dom";
function App() {


  return (
  <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/navbar" element={<NavBar/>} />
        <Route path="/home" element={<Home/>} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signIn" element={<SignIn />} />
      </Routes>
    </BrowserRouter>
  </>
  );
}

export default App
