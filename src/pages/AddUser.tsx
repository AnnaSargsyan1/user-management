import axios from "axios";
import { useForm } from "react-hook-form";
import type { NewUser, User } from "../types/user";
import { useNavigate } from "react-router-dom";


export const AddUser = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<NewUser>();
  const navigate = useNavigate();

  const onSubmit = (data: NewUser) => {
    console.log(data);
    axios
        .post<User>("http://localhost:4000/users", data )
        .then(res => {
            console.log(res)
            reset();
            navigate("/");
        })
        .catch(err => console.error(err))
  };

  return (
    <div className="add-user-container">
      <h2 className="form-title">Add New User</h2>
      <form className="add-user-form" onSubmit={handleSubmit(onSubmit)}>
        <label>
          Name:
          <input 
            type="text"
            {...register("name", { required: "Name is required", minLength: { value: 3, message: "Minimum 3 characters" }, maxLength: { value: 100, message: "Maximum 100 characters" } })} 
          />
          {errors.name && <p className="error">{errors.name.message}</p>}
        </label>

        <label>
          Surname:
          <input 
            type="text" 
            {...register("surname", { required: "Surname is required", minLength: { value: 3, message: "Minimum 3 characters" }, maxLength: { value: 100, message: "Maximum 100 characters" } })} 
          />
          {errors.surname && <p className="error">{errors.surname.message}</p>}
        </label>

        <label>
          Salary:
          <input 
            type="number" 
            {...register("salary", { required: "Salary is required", min: { value: 0, message: "Salary must be positive" } })} 
          />
          {errors.salary && <p className="error">{errors.salary.message}</p>}
        </label>

        <button type="submit" className="submit-btn">Add User</button>
      </form>
    </div>
  );
};
