import { useEffect, useState } from "react";
import type { User } from "../types/user";
import axios from "axios";
import { SingleUser } from "./SingleUser";

export const Users = () => {
  const [users, setUsers] = useState<User[] | null>(null);

    useEffect(() => {
        axios
        .get<User[]>("http://localhost:4000/users")
        .then(res => setUsers(res.data))
        .catch(err => console.error(err));
    }, []);

    if (!users) {
        return <p className="loading">Loading...</p>;
    }

    return (
        <div className="users-container">
        <h2 className="users-title">All Users</h2>
        <div className="users-list">
            {users.map(user => (
            <SingleUser key={user.id} user={user} />
            ))}
        </div>
        </div>
    );
};
