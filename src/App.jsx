import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://api12-hli3.onrender.com/products")
      .then((res) => {
        console.log("Status:", res.status);

        if (!res.ok) {
          throw new Error(`HTTP Error: ${res.status}`);
        }

        return res.json();
      })
      .then((data) => {
        console.log("Data:", data);
        setProducts(data);
      })
      .catch((err) => {
        console.error("Fetch Error:", err);
      });
  }, []);

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Rs. {product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default App;