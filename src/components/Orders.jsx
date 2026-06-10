import { useState } from "react";

const Orders = () => {
  const [Orders, setOrders] = useState([]);


  const handleGetOrder = () => {
    fetch("http://localhost:8888/api/zamowienia")
      .then((res) => res.json())
      .then((data) => setOrders(Array.isArray(data) ? data : []))
      .catch((err) => console.error(err));
  };

    return ( 
    <>
      <button onClick={handleGetOrder}>Wyświetl zamówienia</button>
      <ul>
        {Orders.map((p) => (
          <li key={p.id}>
            {p.nazwa_produktu}
            <br /> zamówieone przez: {p.Imie}
          </li>
        ))}
      </ul>
    </> );
}
 
export default Orders;