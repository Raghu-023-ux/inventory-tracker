function ItemData({ items }) {
  return (
    <>
      {items.map((curItem) => {
        const {id, Date: itemDate, itemName, price, expiry, quantity } = curItem;
        
        return (
          <tr key={id} className="hover:bg-gray-50">
            <td className="py-3 px-4 text-xs font-mono text-gray-500">
              {id.slice(0, 5)}...
            </td> 
            <td className="py-3 px-4 text-sm text-gray-700">
              {itemDate instanceof Date ? itemDate.toLocaleDateString() : itemDate}
            </td>
            <td className="py-3 px-4 text-sm text-gray-700">{itemName}</td>
            <td className="py-3 px-4 text-sm text-gray-700">{price}</td>
            <td className="py-3 px-4 text-sm text-gray-700">
              {typeof expiry === 'object' && expiry instanceof Date ? expiry.toLocaleDateString() : expiry}
            </td>
            <td className="py-3 px-4 text-sm text-gray-700">{quantity}</td>
          </tr>
        );
      })}
    </>
  );
}

export default ItemData;
