
import React, { useEffect, useState } from "react";
import { fetchUsers, deleteUser } from "../api";
import { Link } from "react-router-dom";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers()
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    deleteUser(id).then(() => {
      setUsers(users.filter((u) => u.id !== id));
    });
  };

  if (loading) return <p>Loading users...</p>;

  return (
    <div>
      <h2>User Management</h2>
      <Link to="/create">➕ Add User</Link>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Phone</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td><Link to={`/users/${u.id}`}>{u.name}</Link></td>
              <td>{u.email}</td>
              <td>{u.phone}</td>
              <td>
                <Link to={`/edit/${u.id}`}>✏️ Edit</Link>
                <button onClick={() => handleDelete(u.id)}>🗑 Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;
