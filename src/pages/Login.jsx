import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; 

function Login() {
  const{login}=useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  

const handleLogin = async (e) => {
  e.preventDefault();
  setError('');

  try {
    const response = await fetch("http://localhost:8080/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    if (response.ok) {
      const data = await response.json();
      
      // Structure user data according to your backend response
      const userData = {
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        // Add other fields if needed
      };
      
      login(userData);
      
      // Store token if needed
      if (data.token) {
        localStorage.setItem('token', data.token);
      }
      
      navigate('/main/dashboard');
    } else {
      const errData = await response.json();
      setError(errData.message || "Invalid email or password");
    }
  } catch (err) {
    console.error("Login error:", err);
    setError("Something went wrong. Please try again.");
  }
};

  return (
    <div className="w-screen h-screen bg-gray-100">
      <div className="flex w-full h-full">
        {/* Left Panel */}
        <div className="bg-blue-50 w-1/2 hidden md:flex items-center justify-center">
          <div className="flex flex-col items-center px-8 text-center">
            <h1 className="text-4xl font-bold font-poppins text-sky-700 mb-3">Welcome</h1>
            <p className="text-sm text-gray-600 max-w-xs">
              Manage your inventory effortlessly and stay in control of your stock.
            </p>
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="w-full md:w-1/2 flex items-center justify-center p-3 bg-white">
          <div className="w-full max-w-md">
            <div className="flex flex-col items-center justify-center mb-6">
              <div className="flex items-center gap-3 mb-2">
                <img
                  src="/ced_logo-bgn.png"
                  alt="Logo"
                  className="w-12 h-12 hover:scale-105 transition-transform duration-300"
                />
                <h2 className="text-2xl font-serif font-semibold text-sky-800">Inventory</h2>
              </div>
            </div>

            <form onSubmit={handleLogin}>
              {/* Email Field */}
              <div className="mb-3">
                <label className="block text-sm text-gray-600 mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@aims.in"
                  autoComplete="email"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="mb-4 relative">
                <label className="block text-sm text-gray-600 mb-1">Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between mb-1">
                <label className="flex items-center text-sm">
                  <input type="checkbox" className="form-checkbox mr-2" />
                  Remember Me
                </label>
                <Link to="/forgot-password" className="text-sm text-blue-600 font-medium hover:underline hover:text-blue-800 transition-colors duration-200">
                  Forgot Password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-sky-700 text-white active:scale-95 transition-transform duration-100 py-2 rounded-lg hover:bg-sky-800 transition"
              >
                Login
              </button>

              {error && (
                <div className="mt-4 px-4 py-2 bg-red-100 text-red-700 text-sm rounded-md text-center border border-red-300">
                  {error}
                </div>
              )}
            </form>

            {/* Company Credit */}
            <p className="text-xs text-center text-gray-400 mt-4">
              Made by <span className="text-blue-600 font-medium">@CED Labs Pvt Ltd</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;