import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function Login() {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/add");
  };

  return (
    <div>
      <h1>Login</h1>
      <button onClick={handleLogin}>Simulate Login</button>
    </div>
  );
}

export default Login;