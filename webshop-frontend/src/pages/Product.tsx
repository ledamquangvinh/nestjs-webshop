import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api/product";

function Products() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div>
      <h1>Products</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {products.map((p) => (
          <Link
            to={`/product/${p._id}`}
            key={p._id}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "8px",
                textAlign: "center",
                cursor: "pointer",
              }}
            >
              <img
                src={p.image}
                alt={p.name}
                style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "6px" }}
              />
              <h3>{p.name}</h3>
              <p>${p.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Products;