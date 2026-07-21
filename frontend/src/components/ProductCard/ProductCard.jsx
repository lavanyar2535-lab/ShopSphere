import "./ProductCard.css";
import { Link } from "react-router-dom";
import getImageUrl from "../../utils/imageUrl";

function ProductCard({ product }) {
  const imageUrl = getImageUrl(product.image);

  return (
    <Link
      to={`/product/${product._id}`}
      className="product-card-link"
    >
      <div className="product-card">
        <img
          src={imageUrl}
          alt={product.title}
          onError={(e) => {
            e.target.src =
              "https://placehold.co/350x250?text=Image+Not+Found";
          }}
        />

        <div className="product-info">
          <h3>{product.title}</h3>

          <p>{product.category}</p>

          <h2>₹{product.price}</h2>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;