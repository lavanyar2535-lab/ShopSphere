import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./AddProduct.css";
import Swal from "sweetalert2";

function AddProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });

  const [image, setImage] = useState(null);

  // ===============================
  // Handle Text Input Changes
  // ===============================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ===============================
  // Handle Image Selection
  // ===============================

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // ===============================
  // Submit Product
  // ===============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Create FormData
      const productData = new FormData();

      productData.append("title", formData.title);
      productData.append(
        "description",
        formData.description
      );
      productData.append("price", formData.price);
      productData.append(
        "category",
        formData.category
      );
      productData.append("stock", formData.stock);

      // Add image only if selected
      if (image) {
        productData.append("image", image);
      }

      // Send multipart/form-data request
      await API.post("/products", productData);

      await Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Product added successfully.",
        timer: 1800,
        showConfirmButton: false,
      });

      navigate("/admin/products");
    } catch (error) {
      console.log(error);

      Swal.fire({
        icon: "error",
        title: "Failed",
        text:
          error.response?.data?.message ||
          "Failed to add product.",
      });
    }
  };

  return (
    <div className="add-product">
      <h1>📦 Add New Product</h1>

      <form onSubmit={handleSubmit}>
        {/* Product Title */}

        <input
          type="text"
          name="title"
          placeholder="Product Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        {/* Description */}

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        {/* Price */}

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        {/* Category */}

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        {/* Image Upload */}

        <label>
          Product Image
        </label>

        <input
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={handleImageChange}
        />

        {/* Stock */}

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={formData.stock}
          onChange={handleChange}
          required
        />

        {/* Submit */}

        <button type="submit">
          ➕ Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;