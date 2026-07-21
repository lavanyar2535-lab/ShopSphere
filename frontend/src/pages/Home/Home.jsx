import { useEffect, useState } from "react";
import API from "../../services/api";
import ProductCard from "../../components/ProductCard/ProductCard";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
const [search, setSearch] = useState("");

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const timer = setTimeout(() => {
    fetchProducts(search);
  }, 500);

  return () => clearTimeout(timer);
}, [search]);

  const fetchProducts = async (searchValue = "") => {
  try {
    const res = await API.get(
      `/products?search=${searchValue}`
    );

    setProducts(res.data.products);
  } catch (error) {
    console.log(error);
  }
};

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <section
        style={{
          background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
          color: "#fff",
          padding: "90px 20px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "50px",
            marginBottom: "15px",
          }}
        >
          Welcome to ShopSphere
        </h1>

        <p
          style={{
            fontSize: "20px",
            opacity: "0.95",
          }}
        >
          Everything You Need, All in One Place.
        </p>
      </section>

      <section
        style={{
          padding: "50px 40px",
        }}
      >

<input
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "100%",
    maxWidth: "500px",
    display: "block",
    margin: "30px auto",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  }}
/>

        <h2
          style={{
            textAlign: "center",
            marginBottom: "40px",
            fontSize: "34px",
          }}
        >
          Featured Products
        </h2>

        {products.length === 0 ? (
          <EmptyState
            title="No Products Available"
            subtitle="Products will appear here soon."
          />
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(280px,1fr))",
              gap: "25px",
            }}
          >
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;