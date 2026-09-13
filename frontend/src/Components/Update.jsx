import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import NavBar from "./NavBar";
function Update( ){
  const navigate = useNavigate();

  const[Date,setDate] = useState("")
  const[itemName,setItemName] = useState("")
  const[price,setPrice] = useState("")
  const[expiry,setExpiry] = useState("")
  const[quantity,setQuantity] = useState("")
  const {id} = useParams();
  const handleSubmit = async (event)=>{
    event.preventDefault();
    const formItem ={ 
      id : id,
      Date,
      quantity,
      itemName,
      price,
      expiry
    }
    try{
    const token = localStorage.getItem("token");
    const response = await fetch('http://localhost:5000/update',{
      method:'POST',
      headers:
      {'Content-Type' : 'application/json',
      "Authorization": `Bearer ${token}`
    },
    body : JSON.stringify(formItem)
  });

    const res = await response.json();

      if (!response.ok) {
        console.log(res.message);
        return;
      }

    setDate("");
    setItemName("");
    setPrice("");
    setExpiry("");
    setQuantity("");

    
    alert("Item Updated successfully!");
    navigate('/view');
  }catch(error){
    console.error("Failed to Update listing:", error);
  };
    }


  return(
    <>
      <NavBar/>
      <div className="min-h-screen mt-10 ml-65 mr-65">
        <h1 className="text-center ">Add item details</h1>
      <form onSubmit={handleSubmit}>
        <label  htmlFor="date"  className="block mb-1 font-medium">Date :</label>
        <input type="date" id="date" value={Date} onChange={(e)=>setDate(e.target.value)}  className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>

        <label  htmlFor="itemName"  className="block mb-1 font-medium">Item Name :</label>
        <input type="text" placeholder="Enter Item Name" id="item" value={itemName} onChange={(e)=>setItemName(e.target.value)}  className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>

        <label  htmlFor="price"  className="block mb-1 font-medium">Price :</label>
        <input type="number" placeholder="Enter amount in ruppee " id="date" value={price} onChange={(e)=>setPrice(e.target.value)}  className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>

        <label  htmlFor="expiry"  className="block mb-1 font-medium">Expiry Date :</label>
        <input type="date" id="expiry" value={expiry} onChange={(e)=>setExpiry(e.target.value)}  className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>

        <label  htmlFor="quantity"  className="block mb-1 font-medium">Quantity :</label>

        <input type="number" id="quantity" placeholder="Enter Quantity"  value={quantity} onChange={(e)=>setQuantity(e.target.value)}  className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4"/>

        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg font-medium hover:bg-blue-600 transition">Save Item</button>

      </form>
      </div>
    </>
  )
}
export default Update;