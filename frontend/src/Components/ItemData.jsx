function ItemData({ items = [] }) {
  if(!Array.isArray(items)){
    return null;
  }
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
          </tr>
        );
      })}
    </>
  );
}

export default ItemData;
