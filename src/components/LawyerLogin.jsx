import React, { useState } from "react";
import { User, Lock, LogIn, Eye, EyeOff } from "lucide-react";
import { authenticateUser } from "../utils/auth";

const LawyerLogin = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Attempt to authenticate (only for lawyer)
    const authResult = authenticateUser(
      credentials.username,
      credentials.password,
      "lawyer"
    );

    if (authResult.authenticated) {
      // Clear any previous errors
      setError("");
      // Call parent component's login handler with user details
      onLogin({
        ...credentials,
        type: "lawyer",
        user: authResult.user,
      });
    } else {
      // Check for hardcoded test accounts
      if (
        (credentials.username === "lawyer1" && credentials.password === "pass123") ||
        (credentials.username === "lawyer2" && credentials.password === "pass456")
      ) {
        // Hardcoded authentication for test accounts
        const user = {
          username: credentials.username,
          name: credentials.username === "lawyer1" ? "Sarah Johnson" : "Michael Brown",
          specialization: credentials.username === "lawyer1" ? "Corporate Law" : "Intellectual Property",
          type: "lawyer",
        };
        
        onLogin({
          ...credentials,
          type: "lawyer",
          user: user,
        });
      } else {
        // Set error message if authentication fails
        setError("Invalid username or password");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white shadow-md rounded-lg p-8">
        <h2 className="text-center text-3xl font-extrabold text-primary mb-6">
          Lawyer Login Portal
        </h2>

        {/* Error Message */}
        {error && (
          <div className="mb-4 text-center text-red-600 bg-red-50 p-3 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              name="username"
              placeholder="Username"
              required
              value={credentials.username}
              onChange={handleChange}
              className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              required
              value={credentials.password}
              onChange={handleChange}
              className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            />
            <div 
              className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5 text-gray-400" />
              ) : (
                <Eye className="h-5 w-5 text-gray-400" />
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-gray-800 transition duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center"
          >
            <LogIn className="mr-2 h-5 w-5" />
            Login as Lawyer
          </button>
        </form>

        {/* Helpful Login Information */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Lawyer Test Accounts:</p>
          <p>Username: lawyer1 | Password: pass123</p>
          <p>Username: lawyer2 | Password: pass456</p>
          <p className="mt-4 text-xs text-gray-500">
            For authorized lawyers only. Clients should use the client portal to login.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LawyerLogin;
