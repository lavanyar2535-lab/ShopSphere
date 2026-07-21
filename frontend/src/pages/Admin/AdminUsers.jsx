import { useEffect, useState } from "react";
import API from "../../services/api";
import { toast } from "react-toastify";

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/auth/users");
      setUsers(res.data.users);
    } catch (error) {
      console.log(error);
    }
  };

const deleteUser = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmDelete) return;

  try {
    const res = await API.delete(`/auth/users/${id}`);

    toast.success(res.data.message);

    fetchUsers();
  } catch (error) {
    console.log(error);

    toast.error(
  error.response?.data?.message ||
  "Failed to delete user"
);
  }
};

  return (
    <div style={{ width: "90%", margin: "40px auto" }}>
      <h1>User Management</h1>

<input
  type="text"
  placeholder="Search users..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    margin: "20px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
  }}
/>


      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Joined</th>
           <th>Action</th>

          </tr>
        </thead>

        <tbody>
  {users
    .filter(
      (user) =>
        user.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        user.email
          .toLowerCase()
          .includes(search.toLowerCase())
    )
    .map((user) => (
      <tr key={user._id}>
        <td>{user.name}</td>

        <td>{user.email}</td>

        <td>{user.role}</td>

        <td>
  {new Date(user.createdAt).toLocaleDateString()}
</td>

<td>
  <button
    onClick={() => deleteUser(user._id)}
    style={{
      background: "#dc2626",
      color: "white",
      border: "none",
      padding: "8px 14px",
      borderRadius: "6px",
      cursor: "pointer",
    }}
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

export default AdminUsers;