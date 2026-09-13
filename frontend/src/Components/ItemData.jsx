import { useNavigate } from "react-router-dom";
function ItemData({ items = [], onItemDeleted ,onItemPurchased}) {
  const navigate = useNavigate();
  if(!Array.isArray(items)){
    return null;
  }

  const UpdateOnClick= async (event,id)=>{
    event.preventDefault();
    if (!id) return;
    navigate(`/update/${id}`);
  }

  const PurchaseOnClick= async (event,id)=>{
    event.preventDefault();
    if (!id) return;
    const requestBody = JSON.stringify({ id });

    try{
      const token = localStorage.getItem("token");
      const response = await fetch('http://localhost:5000/purchase',{
      method:'POST',
      headers:
      {'Content-Type' : 'application/json',
      "Authorization": `Bearer ${token}`},
      body: requestBody
    })
    const data = await response.json();
      if (!response.ok) {
        alert(data.message);
        return;
      }
      if (onItemPurchased) {
        onItemPurchased(id);
      }
  }
    catch(error){
      console.log('error while purchasing',error)
    }
    
  }


  const handleOnClick= async (event,id)=>{
    event.preventDefault();
    if (!id) return;
    console.log(id)
    const requestBody = JSON.stringify({ id });
    console.log(requestBody)

    try{
      const token = localStorage.getItem("token");
      const response = await fetch('http://localhost:5000/delete',{
      method:'POST',
      headers:
      {'Content-Type' : 'application/json',
      "Authorization": `Bearer ${token}`},
      body: requestBody
      
    })
    const data = await response.json();
      if (!response.ok) {
        alert(data.message);
        return;
      }
      if (onItemDeleted) {
        onItemDeleted(id);
      }
  }
    catch(error){
      console.log('error in delete',error)
    }
  }; 
  return (
    <>
      {items.map((curItem, index) => {
        const {_id, Date: itemDate, itemName, price, expiry, quantity } = curItem;
        
        const formattedDate = itemDate ? new Date(itemDate).toLocaleDateString('en-US', { timeZone: 'UTC' }) : '';
        const formattedExpiry = expiry ? new Date(expiry).toLocaleDateString('en-US', { timeZone: 'UTC' }) : '';
        
        return (
          <tr key={_id || index} className="hover:bg-gray-50">
            <td className="py-3 px-4 text-xs font-mono text-gray-500">
              {_id ? String(_id).slice(0, 5): "N/A"}...
            </td> 
            <td className="py-3 px-4 text-sm text-gray-700">
              {formattedDate}
            </td>
            <td className="py-3 px-4 text-sm text-gray-700">{itemName}</td>
            <td className="py-3 px-4 text-sm text-gray-700">{price}</td>
            <td className="py-3 px-4 text-sm text-gray-700">
              {formattedExpiry}
            </td>
            <td className="py-3 px-4 text-sm text-gray-700">{quantity}</td>
            <td className="py-4 px-6 text-sm text-center"> 
              <button 
                onClick={(event)=>handleOnClick(event,_id)}
                className="px-4 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 hover:text-red-700 border border-red-200 rounded-md transition-all duration-150 shadow-sm"
              >Delete</button>
                <button 
                onClick={(event)=>UpdateOnClick(event,_id)}
                className="px-4 py-1.5 text-xs font-semibold text-green-600 bg-red-50 hover:bg-red-100 hover:text-green-700 border border-red-200 rounded-md transition-all duration-150 shadow-sm"
              >Update</button>
                <button 
                  onClick={(event)=>PurchaseOnClick(event,_id)}
                  disabled={quantity <= 0}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all duration-150 shadow-sm ${
                    quantity <= 0 
                      ? "bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed" 
                      : "text-blue-600 bg-red-50 hover:bg-red-100 hover:text-blue-700 border border-red-200"
                  }`}
                >{quantity <= 0 ? "Out of Stock" : "Purchase"}</button>
            </td>
          </tr>
        );
      })}
    </>
  );
}

export default ItemData;
