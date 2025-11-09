import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Register(){
    const [form,setForm] = useState({
        name : "",
        email: "",
        password : "",
    });
    const [error,setError] = useState("");
    const navigate=useNavigate();
    const handleChange = (e)=>{
        setForm({...form,[e.target.name]:e.target.value});
    };
    const handleSubmit = async(e)=>{
        e.preventDefault();
        try{
            const response = await API.post("/auth/register",form);
            // localStorage.setItem("token",response.data.token);
            navigate("/");
        }catch(err){
            setError("Registration failed. Try again.");
        }
    }
     return (
    <div className="register-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        <button type="submit">Sign Up</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}