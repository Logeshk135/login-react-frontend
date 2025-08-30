import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(""); // login message
  const [isSuccess, setIsSuccess] = useState(false); // success check

  const handleSubmit = (e) => {
    e.preventDefault();

    // LocalStorage la register panna user details check panna
    const storedUser = localStorage.getItem("username");
    const storedPass = localStorage.getItem("password");

    if (username === storedUser && password === storedPass) {
      setMessage("Login Successful!");
      setIsSuccess(true);

      // clear inputs
      setUsername("");
      setPassword("");
    } else {
      setMessage("Login Failed. Wrong Username or Password");
      setIsSuccess(false);
    }
  };

  return (
    <div className="app">
      <div className="login-box">
        <h2>Welcome !!!</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>

        {/* Message box inside login-box */}
        {message && (
          <p
            style={{
              marginTop: "10px",
              width: "100%",
              fontWeight: "bold",
              color: isSuccess ? "green" : "red",
            }}
          >
            {message}
          </p>
        )}

        <p>
          Do you haven’t account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
