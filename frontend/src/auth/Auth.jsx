import { useState } from "react";
import "./Auth.css";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState("user");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save role after login/signup
    localStorage.setItem("role", role);

    alert(`${isLogin ? "Logged in" : "Account created"} as ${role}`);

    window.location.href = "/dashboard";
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <h1>Excel Analytics</h1>
        <p>Capturing insights, creating value</p>
      </div>

      <div className="auth-right">
        <h2>{isLogin ? "Login" : "Create Account"}</h2>

        <div className="role-switch">
          <button
            className={role === "user" ? "active" : ""}
            onClick={() => setRole("user")}
          >
            User
          </button>
          <button
            className={role === "admin" ? "active" : ""}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && <input type="text" placeholder="Username" required />}
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          <button type="submit">
            {isLogin ? "Login" : "Create account"}
          </button>
        </form>

        <p className="switch-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Sign up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}
