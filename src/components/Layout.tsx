import { useEffect, useRef } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import AppButton from "./AppButton";
import { useAuthStore } from "../store/authStore";

function Layout() {
  const { isAuthenticated, username, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    mainRef.current?.focus();
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header>
        <nav aria-label="Main navigation">
          <Link
            to="/"
            aria-current={location.pathname === "/" ? "page" : undefined}
          >
            Home
          </Link>

          {isAuthenticated ? (
            <>
              <Link
                to="/add"
                aria-current={location.pathname === "/add" ? "page" : undefined}
              >
                Add Movie
              </Link>

              <span className="account-name">Logged in as {username}</span>

              <AppButton type="button" variant="secondary" onClick={handleLogout}>
                Logout
              </AppButton>
            </>
          ) : (
            <Link
              to="/login"
              aria-current={location.pathname === "/login" ? "page" : undefined}
            >
              Login
            </Link>
          )}
        </nav>
      </header>

      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;