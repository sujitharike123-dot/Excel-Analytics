import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#111",
      color: "white"
    }}>
      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "15px 30px",
          fontSize: "18px",
          cursor: "pointer"
        }}
      >
        LOGIN
      </button>
    </div>
  );
}
