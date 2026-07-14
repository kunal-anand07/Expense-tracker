import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Navbar = () => {
  const navigate = useNavigate();
  const userRaw = localStorage.getItem("user");
  const user = userRaw ? JSON.parse(userRaw) : null;

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (err) {
      // Even if the API call fails, proceed with client-side logout
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white font-bold">
            ₹
          </div>
          <span className="text-lg font-semibold text-gray-800">Expense Tracker</span>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <span className="hidden sm:inline text-sm text-gray-600">
              Hi, <span className="font-medium text-gray-800">{user.name}</span>
            </span>
          )}
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
