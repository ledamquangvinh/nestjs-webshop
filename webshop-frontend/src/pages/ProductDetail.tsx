import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../api/product";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    if (!id) return;

    getProductById(id).then((data) => {
      setProduct(data);
    });
  }, [id]);

  if (!product) {
    return <p>Loading product...</p>;
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "40px",
        padding: "40px",
        alignItems: "flex-start",
      }}
    >
      <div>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "400px",
            height: "400px",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />
      </div>

      <div style={{ maxWidth: "500px" }}>
        <h1>{product.name}</h1>

        <h2 style={{ color: "#2c7a7b" }}>${product.price}</h2>

        <p style={{ marginTop: "20px", lineHeight: "1.6" }}>
          {product.description}
        </p>

        <button
          style={{
            marginTop: "30px",
            padding: "12px 24px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#2c7a7b",
            color: "white",
            cursor: "pointer",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetail;