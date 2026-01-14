import React, { useState } from "react";
import { registerUser } from "../services/api";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER"
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    registerUser(user)
      .then(() => alert("User registered successfully"))
      .catch(() => alert("Error registering user"));
  };

  return (
    <div>
      <h2>User Registration</h2>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <br /><br />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <br /><br />
      <input name="password" placeholder="Password" onChange={handleChange} />
      <br /><br />
      <button onClick={handleSubmit}>Register</button>
    </div>
  );
}

export default Register;
