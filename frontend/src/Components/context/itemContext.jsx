import { createContext, useState, useEffect } from "react";

export const ItemContext = createContext();

export function ItemProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    fetch("http://localhost:5000/api/listings/view") 
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch data");
        return res.json();
      })
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching listings from backend:", error);
        setLoading(false);
      });
  }, []);

  return (
    <ItemContext.Provider value={{ items, setItems, loading }}>
      {children}
    </ItemContext.Provider>
  );
}
