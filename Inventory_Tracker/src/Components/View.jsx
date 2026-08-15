import React, { useContext } from "react"; 
import { ItemContext } from "./context/itemContext"; 
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import NavBar from "./NavBar";
import ItemData from "./ItemData";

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
              <th className="py-3 px-4 font-semibold text-sm">Price</th>
              <th className="py-3 px-4 font-semibold text-sm">Expiry Date</th>
              <th className="py-3 px-4 font-semibold text-sm">Quantity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            <ItemData items={items} />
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
