import { useState } from "react";
import { useNavigate } from "react-router-dom";
//import { isEmail } from "../isEmail";

const LoginPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    if (
      email === "alisa.effertz@ethereal.email" &&
      password === "vBFsgxHv91s6SEKypG"
    ) {
      navigate("/menu");
    } else {
      alert("Login failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login Page</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={login}>Login</button>
    </div>
  );
};

export default LoginPage;
