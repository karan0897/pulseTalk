import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5001/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
      });

      const data = await response.json();

      alert(data.message);

      if (response.ok) {
        navigate("/");
      }

    } catch (error) {
      alert("Server error");
    }
  };


  return (
    <div style={styles.container}>
      <form onSubmit={handleRegister} style={styles.form}>
        <h2 style={{ color: "white", textAlign: "center" }}>
          Create Account
        </h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Register
        </button>

        <p style={{ color: "white", textAlign: "center" }}>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/")}
            style={{ color: "#4caf50", cursor: "pointer" }}
          >
            Login
          </span>
        </p>

      </form>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    padding: "40px",
    backgroundColor: "#1f1f1f",
    borderRadius: "10px",
    width: "300px",
    gap: "15px"
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "none"
  },
  button: {
    padding: "10px",
    border: "none",
    backgroundColor: "#4caf50",
    color: "white",
    cursor: "pointer"
  }
};

export default Register;
