
import React, { useState, useEffect } from "react";
import { createUser, updateUser, fetchUserById } from "../api";
import { useNavigate, useParams } from "react-router-dom";

function UserForm() {
  const [user, setUser] = useState({ name: "", email: "", phone: "" });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchUserById(id).then((res) => setUser(res.data));
    }
  }, [id]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      updateUser(id, user).then(() => navigate("/"));
    } else {
      createUser(user).then(() => navigate("/"));
    }
  };

  return (
    <div>
      <h2>{id ? "Edit User" : "Create User"}</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" value={user.name} onChange={handleChange} placeholder="Name" required />
        <input name="email" value={user.email} onChange={handleChange} placeholder="Email" required />
        <input name="phone" value={user.phone} onChange={handleChange} placeholder="Phone" required />
        <button type="submit">{id ? "Update" : "Create"}</button>
      </form>
    </div>
  );
}

export default UserForm;
