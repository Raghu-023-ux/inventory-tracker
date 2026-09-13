import { useState, useEffect } from "react"; 
import { useNavigate } from "react-router-dom";
import NavBar from "./NavBar";
import ItemData from "./ItemData";

function View() {
  
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  useEffect(() => {
      const fetchData = async () =>{
        const token = localStorage.getItem("token");
        if (!token) {
          console.log('no token in view'),
        setItems([]);
        return; 
      }
      try{ 
      const data = await fetch("http://localhost:5000/view",{
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
      }})
      const info = await data.json();
      if (data.ok && Array.isArray(info)) {
        setItems(info);
      } else {
      console.error("Error response:", info);
      setItems([]);
      }

       }catch(err){
        console.error(`error : `,err);
       }
      }
      fetchData();
    },[]);
return (
  <>
    <NavBar />
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="py-3 px-4 font-semibold text-sm">ID</th> 
              <th className="py-3 px-4 font-semibold text-sm">Date</th>
              <th className="py-3 px-4 font-semibold text-sm">Item Name</th>
              <th className="py-3 px-4 font-semibold text-sm">Price Per Item(₹)</th>
              <th className="py-3 px-4 font-semibold text-sm">Expiry Date</th>
              <th className="py-3 px-4 font-semibold text-sm">Quantity</th>
              <th className="py-4 px-6 font-semibold text-sm text-center">Functions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <ItemData 
              items={items} 
              onItemDeleted={(deletedId) => setItems((prev) => prev.filter((item) => item._id !== deletedId))} 
              onItemPurchased={(purchasedId) => setItems((prev) => prev.map((item) => item._id === purchasedId ? { ...item, quantity: item.quantity - 1 } : item))}
            />
          </tbody>
        </table>
      </div>

      <div className="max-w-6xl mx-auto flex justify-start">
        <button 
          onClick={() => navigate("/create")} 
          className="px-6 py-3 mt-8 bg-green-600 text-white font-medium text-sm rounded-lg shadow-md hover:bg-green-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        > 
          Add more items
        </button>
      </div>
    </div>
  </>
);


}

export default View;
