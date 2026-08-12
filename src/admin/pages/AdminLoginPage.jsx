import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SEO from "../../components/SEO";

function AdminLoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      email === "admin@blinkadventuresindia.com" &&
      password === "admin123"
    ) {
      localStorage.setItem("adminLoggedIn", "true");
      navigate("/admin");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <SEO title="Admin Login | Blink Adventures India" robots="noindex, nofollow" />
      <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md">

        {/* Admin Login Heading */}
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-900">
          Admin <span className="text-green-600">Login</span>
        </h1>

        <form onSubmit={handleLogin} className="space-y-5">

          <input
            type="email"
            placeholder="Admin Email"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-300"
          >
            Login
          </button>

        </form>
      </div>
    </div>
  );
}

export default AdminLoginPage;