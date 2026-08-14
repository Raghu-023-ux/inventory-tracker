import React, { useContext } from "react"; 
import { ItemContext } from "./context/itemContext"; 
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import NavBar from "./NavBar";

function View() {
  const { items } = useContext(ItemContext);
  const navigate = useNavigate();

  if (!items || items.length === 0) {
    return (
      <div className="p-8 text-center min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
          <h1 className="text-2xl font-bold mb-4">No Items added yet!</h1>
          <Link to="/create" className="text-blue-500 hover:underline font-medium">
            Create the list of Items
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <NavBar />
      <div className="max-w-2xl mx-auto mt-8 bg-white p-6 rounded-xl shadow-lg">
        <h1 className="font-bold text-3xl text-center mb-6">Item List</h1>
        
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          {items.map((singleItem, index) => (
            <div 
              key={index} 
              className="p-4 border border-gray-200 rounded-lg shadow-sm bg-gray-50 flex flex-col space-y-1 text-base md:text-lg"
            >
              <div className="flex justify-between items-center border-b pb-2 mb-2">
                <span className="font-bold text-blue-600">Item #{index + 1}</span>
                <span className="text-sm text-gray-500">Date: {singleItem.Date || singleItem.date}</span>
              </div>
              <p><strong>Name:</strong> {singleItem.itemName}</p>
              <p><strong>Price:</strong> ₹{singleItem.price}</p>
              <p><strong>Quantity:</strong> {singleItem.quantity}</p>
              {singleItem.expiry && <p><strong>Expiry:</strong> {singleItem.expiry}</p>}
            </div>
            
          ))}
        </div>
          <button 
            onClick={() => navigate("/create")} 
            className="w-full py-3 bg-green-600 text-white font-medium text-sm rounded-lg shadow-md hover:bg-green-700 transition-colors duration-200"
          > 
            Add more items
          </button>
      </div>
    </div>
  );
}

export default View;
