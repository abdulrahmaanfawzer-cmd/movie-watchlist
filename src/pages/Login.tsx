import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import AppButton from "../components/AppButton";
import TextField from "../components/TextField";
import { useAuthStore } from "../store/authStore";

function Login() {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!username.trim()) {
      newErrors.username = "Username is required.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 4) {
      newErrors.password = "Password must be at least 4 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!validate()) return;

    // Simulated login
    login(username.trim());
    navigate("/add");
  };

  return (
    <div>
      <h1>Login</h1>
      <p>
        This is a simulated login for coursework purposes. Any username and
        password combination works as long as both fields are filled in
        correctly.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <TextField
          id="username"
          label="Username"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          error={errors.username}
          required
        />

        <TextField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          required
        />

        <AppButton type="submit">Log In</AppButton>
      </form>
    </div>
  );
}

export default Login;