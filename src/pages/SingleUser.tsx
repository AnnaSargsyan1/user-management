import { Link } from "react-router-dom";
import type { User } from "../types/user";

type SingleUserProps = {
  user: User;
};

export const SingleUser = ({ user }: SingleUserProps) => {
  return (
    <div className="user-card">
      <h3 className="user-name">{user.name} {user.surname}</h3>
      <p className="user-field">
        <span>Salary:</span> ${user.salary}
      </p>
      <Link to={`/users/${user.id}`} className="more-btn">More →</Link>
    </div>
  );
};
