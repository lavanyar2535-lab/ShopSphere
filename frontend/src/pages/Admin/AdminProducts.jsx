import {
  useEffect,
  useState,
  useMemo,
  useCallback,
} from "react";

import { Link } from "react-router-dom";
import API from "../../services/api";
import "./AdminProducts.css";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import EmptyState from "../../components/common/EmptyState";
import useDebounce from "../../hooks/useDebounce";
import Pagination from "../../components/common/Pagination";


function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const debouncedSearch = useDebounce(search, 300);


const productsPerPage = 5;


  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data.products);
    } catch (error) {
      console.log(error);
    }
  }, []);

const deleteProduct = async (id) => {
  const result = await Swal.fire({
    title: "Delete Product?",
    text: "You won't be able to recover this product!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, Delete",
    cancelButtonText: "Cancel",
  });

  if (!result.isConfirmed) return;

  try {
    await API.delete(`/products/${id}`);

    await Swal.fire({
      icon: "success",
      title: "Deleted!",
      text: "Product deleted successfully.",
      timer: 1800,
      showConfirmButton: false,
    });

    fetchProducts();
  } catch (error) {
    console.log(error);

    Swal.fire({
      icon: "error",
      title: "Delete Failed",
      text:
        error.response?.data?.message ||
        "Unable to delete product.",
    });
  }
};

  const filteredProducts = useMemo(() => {
  return products
  .filter((product) =>
    product.title
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase())
  )
  .filter((product) =>
    category === "All"
      ? true
      : product.category === category
  )
  .sort((a, b) => {
    if (sortBy === "priceLow") return a.price - b.price;
    if (sortBy === "priceHigh") return b.price - a.price;
    if (sortBy === "nameAZ") return a.title.localeCompare(b.title);
    if (sortBy === "nameZA") return b.title.localeCompare(a.title);

    return 0;
  });
  }, [products, debouncedSearch, category, sortBy]);

const totalPages = Math.ceil(
  filteredProducts.length / productsPerPage
);

const indexOfLastProduct =
  currentPage * productsPerPage;

const indexOfFirstProduct =
  indexOfLastProduct - productsPerPage;

const currentProducts = filteredProducts.slice(
  indexOfFirstProduct,
  indexOfLastProduct
);

if (products.length === 0) {
  return (
    <div className="admin-products">
      <EmptyState
        title="No Products"
        subtitle="Add your first product to get started."
      />
    </div>
  );
}


  return (
    <div className="admin-products">
      <div className="admin-header">
        
<h1>📦 Products Management</h1>

        <Link to="/admin/add-product">
          <button className="add-btn">
            + Add Product
          </button>
        </Link>
      </div>

<div className="filters">

<input
type="text"
placeholder="Search Products..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
>
<option value="All">All Categories</option>

{[...new Set(products.map(product=>product.category))].map(cat=>(
<option key={cat} value={cat}>
{cat}
</option>
))}

</select>

<select
value={sortBy}
onChange={(e)=>setSortBy(e.target.value)}
>
<option value="">Sort By</option>
<option value="priceLow">Price Low → High</option>
<option value="priceHigh">Price High → Low</option>
<option value="nameAZ">A → Z</option>
<option value="nameZA">Z → A</option>
</select>

</div>

<Pagination
  currentPage={currentPage}
  totalPages={totalPages}
  setCurrentPage={setCurrentPage}
/>


      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Product</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Category</th>
            <th>Action</th>
          </tr>
        </thead>
       <tbody>
  {currentProducts.map((product) => (
    <tr key={product._id}>
      <td>
        <img
  src={
    product.image
      ? product.image.startsWith("http")
        ? product.image
        : `http://localhost:5000${product.image}`
      : "https://placehold.co/70x70?text=No+Image"
  }
  alt={product.title}
  width="70"
  height="70"
  onError={(e) => {
    e.target.src =
      "https://placehold.co/70x70?text=No+Image";
  }}
/>
      </td>

      <td>{product.title}</td>

      <td>₹{product.price}</td>

      <td
className={
product.stock<=5
? "stock-low"
: product.stock<=15
? "stock-medium"
: "stock-good"
}
>
{product.stock}
</td>

      <td>{product.category}</td>

      <td>
        <Link to={`/admin/edit-product/${product._id}`}>
          <button className="edit-btn">
✏ Edit
</button>
        </Link>

        <button
          className="delete-btn"
          onClick={() => deleteProduct(product._id)}
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>
       
      </table>
    </div>
  );
}

export default AdminProducts;