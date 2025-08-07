import React from 'react';
import './Form.css';
import { useNavigate } from 'react-router-dom';
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from 'react-hook-form';

// ✅ Validation Schema using Yup
const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

// Define the form data type
interface FormData {
  email: string;
  password: string;
}

function MyForm() {
  // 🧠 useForm hook with yupResolver
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(validationSchema),
  });

  // ✅ onSubmit function
  const navigate = useNavigate();
  const onSubmit = (data: FormData) => {
    console.log("Form Data:", data);
    // Navigate to the dashboard after successful submission
    navigate('/dashboard');
  };

  return (
    <div className='form-container'>
      <h2>Login Page</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Email Field */}
        <div>
          <label>Email:</label>
          <input
            type="text"
            {...register("email")}
            placeholder="Enter your email"
          />
          <p style={{ color: "red" }}>{errors.email?.message}</p>
        </div>

        {/* Password Field */}
        <div>
          <label>Password:</label>
          <input
            type="password"
            {...register("password")}
            placeholder="Enter your password"
          />
          <p style={{ color: "red" }}>{errors.password?.message}</p>
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default MyForm;