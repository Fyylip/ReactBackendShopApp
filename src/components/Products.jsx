import { useEffect, useState } from "react";
import "../App.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [imieZInputa, setImieZInputa] = useState("");
  const [emailZInputa, setEmailZInputa] = useState("");
  const [ordername, setOrderName] = useState("");
  const [product, setProduct] = useState("");

  useEffect(() => {
    fetch("http://localhost:8888/api/produkty")
      .then((res) => res.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .catch((err) => console.error("Błąd fetch:", err));
  }, []);


  const handleAddUser = (e) => {
    e.preventDefault();

    const userData = {
      imie: imieZInputa,
      email: emailZInputa,
    };

    console.log("Wysyłam dane:", userData);

    fetch("http://localhost:8888/api/uzytkownicy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    })
      .then((res) => {
        console.log("Odpowiedź serwera:", res.status);
        return res.json();
      })
      .then((data) => {
        console.log("Dane z serwera:", data);
        setImieZInputa("");
        setEmailZInputa("");
      })
      .catch((err) => console.error("Błąd dodawania: ", err));
  };

  const handleAddOrder = (e, imie, nazwa) => {
    e.preventDefault();

    const orderData = {
      imie: imie,
      nazwa_produktu: nazwa,
    };

    fetch("http://localhost:8888/api/zamowienia", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    }).then((res) => {
      return res.json();
    });
  };
  return (
    <div>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.nazwa} - {p.cena} zł{" "}
            <button onClick={(e) => handleAddOrder(e, ordername, p.nazwa)}>
              Kup
            </button>
          </li>
        ))}
      </ul>
      <form>
        <input
          type="text"
          placeholder="Podaj imie do zakupu"
          onChange={(e) => setOrderName(e.target.value)}
        />
        <button type="submit">Kup</button>
      </form>
      <form onSubmit={handleAddUser}>
        <input
          type="text"
          value={imieZInputa}
          onChange={(e) => setImieZInputa(e.target.value)}
          placeholder="Imię"
          required
        />
        <input
          type="email"
          value={emailZInputa}
          onChange={(e) => setEmailZInputa(e.target.value)}
          placeholder="Email"
          required
        />
        <button type="submit">Dodaj użytkownika</button>
      </form>
    </div>
  );
};

export default Products;
