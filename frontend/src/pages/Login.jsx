import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5001/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        alert("Login Successful 🚀");
        navigate("/chat");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Server error");
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleLogin} style={styles.form}>
        <h2 style={styles.title}>PulseTalk Login</h2>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Login
        </button>

        <p style={styles.registerText}>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={styles.registerLink}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #19bc8b, #0b679c)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    padding: "40px",
    backgroundColor: "#030809",
    borderRadius: "12px",
    width: "320px",
    gap: "20px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
    border: "1px solid #041a05",
  },
  title: {
    color: "white",
    textAlign: "center",
    marginBottom: "10px",
    fontSize: "26px",
    letterSpacing: "1px",
  },
  input: {
    padding: "12px 15px",
    borderRadius: "25px",
    border: "none",
    outline: "none",
    fontSize: "15px",
    transition: "0.3s",
  },
  button: {
    padding: "12px",
    border: "none",
    borderRadius: "25px",
    backgroundColor: "#4caf50",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
    transition: "0.3s",
  },
  registerText: {
    textAlign: "center",
    color: "#ccc",
    fontSize: "14px",
  },
  registerLink: {
    color: "#4caf50",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.2s",
  },
};

// Hover effects with inline CSS workaround
document.addEventListener("mouseover", function (e) {
  if (e.target.style && e.target.style.cursor === "pointer") {
    e.target.style.opacity = "0.8";
  }
});
document.addEventListener("mouseout", function (e) {
  if (e.target.style && e.target.style.cursor === "pointer") {
    e.target.style.opacity = "1";
  }
});

export default Login;
