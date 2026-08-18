import React,{useState} from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { UserContext } from "./context/userContext";
import Welcome from "./Welcome";
import { useContext } from "react";
import NavBar from "./NavBar";

function Signup(){
const { setUser } = useContext(UserContext);

const navigate = useNavigate();

const [userName,setUserName] = useState('')
const [email,setEmail] = useState('')
const [password,setPassword] = useState('')
const [check,setCheck] =useState('')


  const handleSubmit = async (event)=>{
    event.preventDefault();
    const formData ={
      userName,
      email,
      password,
      check
    }
    const response = await fetch('http://localhost:5000/signup' ,{method:"POST",headers: {
      "Content-Type": "application/json"},
      body : JSON.stringify(formData)})
    
    const data = await response.json();
    setUser(formData);
    console.log(formData);

    navigate('/welcome');
  }


  return( 
  <>
  <NavBar/>
  <div  className="min-h-screen flex items-center justify-center bg-gray-100">
    <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
    <h1 className="font-bold text-3xl  text-center mb-6" >Sign up</h1>
    <p className="font-light text-2xl text-center mb-8">Sign up to continue</p>

    <form onSubmit={handleSubmit}>
        <label  htmlFor="username"  className="block mb-1 font-medium">Name :</label>
        <input type="text" id="username" value={userName} onChange={(e)=>setUserName(e.target.value)}  className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>
        <br />
        <label htmlFor="email"  className="block mb-1 font-medium">Email:</label>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} id="email" className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>
        <br />
        <label htmlFor="password" className="block mb-1 font-medium">Password:</label>
        <input type="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)}  className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>
        <br />
      
      <div>
            <button 
              type="submit" 
              className="w-full block mt-3 font-bold text-white text-center mb-2 bg-green-500 py-2 rounded-lg hover:bg-green-600 transition-colors">Sign up</button>
      </div>
      <div>
        <label htmlFor="rememberme" className="flex items-center gap-2 mb-4"><span>Remember me</span></label>
        <input type="checkbox" id="rememberme"  value={check} onChange={(e)=>setCheck(e.target.checked)} className="bg-blue-600 gap-2 text-white py-2 rounded-lg cursor-pointer hover:bg-blue-700"/>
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