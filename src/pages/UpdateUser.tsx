import axios from "axios";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import type { User } from "../types/user";

export const UpdateUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors }, reset } = useForm<User>();

  useEffect(() => {
    axios.get<User>(`http://localhost:4000/users/${id}`)
      .then(res => reset(res.data))
      .catch(err => console.error(err));
  }, [id, reset]);

  const onSubmit = (data: User) => {
    axios.patch<User>(`http://localhost:4000/users/${id}`, data)
      .then(() => navigate(`/users/${id}`))
      .catch(err => console.error(err));
  };

  return (
    <div className="add-user-container">
      <h2 className="form-title">Update User</h2>
      <form className="add-user-form" onSubmit={handleSubmit(onSubmit)}>
        <label>
          Name:
          <input 
            type="text"
            {...register("name", { required: "Name is required", minLength: 3, maxLength: 100 })} 
          />
          {errors.name && <p className="error">{errors.name.message}</p>}
        </label>

        <label>
          Surname:
          <input 
            type="text" 
            {...register("surname", { required: "Surname is required", minLength: 3, maxLength: 100 })} 
          />
          {errors.surname && <p className="error">{errors.surname.message}</p>}
        </label>

        <label>
          Salary:
          <input 
            type="number" 
            {...register("salary", { required: "Salary is required", min: 0 })} 
          />
          {errors.salary && <p className="error">{errors.salary.message}</p>}
        </label>

        <button type="submit" className="submit-btn">Update User</button>
      </form>
    </div>
  );
};
