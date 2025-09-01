
import React, { useEffect, useState } from "react";
import { fetchUserById } from "../api";
import { useParams, Link } from "react-router-dom";

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUserById(id).then((res) => setUser(res.data));
  }, [id]);

  if (!user) return <p>Loading user details...</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <Link to="/">⬅ Back to List</Link>
    </div>
  );
}

export default UserDetail;
