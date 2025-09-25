import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import type { User } from "../types/user";

export const UserDetails = () => {
  const { id } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get<User>(`http://localhost:4000/users/${id}`)
      .then(res => setUser(res.data))
      .catch(err => {
        if (err.response?.status === 404) {
          navigate("/");
        } else {
          console.error(err);
        }
      });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    axios
        .delete(`http://localhost:4000/users/${id}`)
        .then(() => navigate("/"))
        .catch(err => console.error(err));
  };

  if (!user) {
    return <p className="loading">Loading...</p>;
  }

  return (
    <main className="user-details-container">
      <h2 className="user-title">User Details</h2>
      <div className="user-card">
        <div className="user-field"><span>ID:</span> {user.id}</div>
        <div className="user-field"><span>Name:</span> {user.name}</div>
        <div className="user-field"><span>Surname:</span> {user.surname}</div>
        <div className="user-field"><span>Salary:</span> ${user.salary}</div>

        <div className="buttons">
            <Link to="/" className="back-btn">← Back to Users</Link>
            <Link to={`/update/${user.id}`} className="update-btn">Update</Link>
            <button className="delete-btn" onClick={handleDelete}>Delete</button>
        </div>

      </div>
    </main>
  );
};
