import { useState } from 'react'
import Create from './Components/Create';
import View from './Components/View';
import { UserContext } from './Components/context/userContext';
import { ItemContext } from './Components/context/itemContext';
import Signup from './Components/Signup'
import SignIn from './Components/SignIn';
import NavBar from './Components/NavBar';
import Home from './Components/Home';
import Welcome from './Components/Welcome';
import { BrowserRouter, Routes, Route ,Navigate, Router, useParams, } from "react-router-dom";
import Update from './Components/Update';
function App() {
  const [submittedData,setSubmittedData]= useState(null)
  const [fullDetails,setFullDetails] = useState([])


  return (
  <>
  <UserContext.Provider value={{ user: submittedData, setUser: setSubmittedData }}>
    <ItemContext.Provider value={{ items: fullDetails, setItems: setFullDetails }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="/navbar" element={<NavBar/>} />
          <Route path="/home" element={<Home/>} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signIn" element={<SignIn />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/create" element={<Create />} />
          <Route path="/view" element={<View />} />
          <Route path="/update/:id" element={<Update/>} />
        </Routes>
      </BrowserRouter>
    </ItemContext.Provider>
  </UserContext.Provider>
  </>
  );
}

export default App
