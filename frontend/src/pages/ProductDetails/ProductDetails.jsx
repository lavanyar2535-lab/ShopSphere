import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../services/api";


function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await API.get(`/products/${id}`);
      setProduct(res.data.product);
    } catch (error) {
      console.log(error);
    }
  };

  if (!product) return <h2>Loading...</h2>;

const addToCart = async () => {
  try {
    const res = await API.post("/cart/add", {
      productId: product._id,
      quantity: 1,
    });

    alert(res.data.message);
  } catch (error) {
    console.log(error);

     alert(error.response?.data?.message || "Failed to add product");
  }
};


  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "50px auto",
        display: "flex",
        gap: "40px",
      }}
    >
      
      <img
  src={
    product.image ||
    "https://placehold.co/350x350?text=No+Image"
  }
  alt={product.title}
  style={{
    width: "350px",
    borderRadius: "10px",
  }}
/>

      <div>
        <h1>{product.title}</h1>

        <p>{product.description}</p>

        <h2>₹{product.price}</h2>

        <h3>Category: {product.category}</h3>

        <h3>Stock: {product.stock}</h3>

        <button
  onClick={addToCart}
  style={{
    marginTop: "20px",
    padding: "12px 30px",
    background: "#2563eb",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "8px",
  }}
>
  Add to Cart
</button>

      </div>
    </div>
  );
}

export default ProductDetails;