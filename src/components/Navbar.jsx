import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
const API = import.meta.env.VITE_API_URL;

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await axios.get(`${API}/api/v1/user/checkauth`, {
          withCredentials: true,
        });
        setIsAuth(true);
      } catch {
        setIsAuth(false);
      }
    };

    checkAuth();
  }, [location]);

  const handleLogout = async () => {
    try {
      await axios.post(
        `${API}/api/v1/user/logout`,
        {},
        { withCredentials: true },
      );

      setIsAuth(false);
      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold text-cyan-400 tracking-wide">
        PhishGuard 🛡️
      </h1>

      <div className="flex items-center gap-6">
        <NavLink to="/" className="hover:text-cyan-400">
          Home
        </NavLink>

        {!isAuth && (
          <>
            <NavLink to="/login" className="hover:text-cyan-400">
              Login
            </NavLink>
            <NavLink to="/register" className="hover:text-cyan-400">
              Register
            </NavLink>
          </>
        )}

        {isAuth && (
          <>
            <NavLink to="/dashboard" className="hover:text-cyan-400">
              Dashboard
            </NavLink>

            <NavLink to="/history" className="hover:text-cyan-400">
              History
            </NavLink>
          </>
        )}

        <NavLink to="/about" className="hover:text-cyan-400">
          About
        </NavLink>
        {isAuth && (
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-400 px-4 py-2 rounded-lg text-black font-semibold transition"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
