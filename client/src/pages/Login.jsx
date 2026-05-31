import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    localStorage.setItem("user", email);
    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <h2>Job Tracker Login</h2>

      <input
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
        style={styles.input}
      />

      <button onClick={handleLogin} style={styles.button}>
        Login
      </button>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "100px" },
  input: { padding: "10px", margin: "10px", width: "200px" },
  button: { padding: "10px 20px", cursor: "pointer" },
};