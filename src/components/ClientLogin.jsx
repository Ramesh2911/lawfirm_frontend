import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { authenticateClientByEmail } from "../utils/auth";

const ClientLogin = ({ onLogin, onRegisterClick }) => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (error) setError("");
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate inputs
    if (!credentials.email || !credentials.password) {
      setError("Please fill in all fields");
      return;
    }
    
    // Try to authenticate using the utility
    const authResult = authenticateClientByEmail(
      credentials.email,
      credentials.password
    );
    
    if (authResult.authenticated) {
      // Authentication successful
      onLogin({
        ...authResult.user,
        type: "client",
      });
    } else {
      // Try to find in localStorage as fallback
      const clients = JSON.parse(localStorage.getItem("clients") || "[]");
      const client = clients.find(
        c => c.email === credentials.email && c.password === credentials.password
      );
      
      if (client) {
        // Authentication successful
        onLogin({
          ...client,
          type: "client",
        });
      } else {
        // Authentication failed
        setError("Invalid email or password");
      }
    }
    
    // Add mock data support for testing - remove in production
    if (
      (credentials.email === "client1@example.com" && credentials.password === "pass123") ||
      (credentials.email === "client2@example.com" && credentials.password === "pass456")
    ) {
      onLogin({
        id: Date.now().toString(),
        fullName: credentials.email === "client1@example.com" ? "John Doe" : "Jane Smith",
        email: credentials.email,
        type: "client",
      });
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white shadow-md rounded-lg p-8">
        <h2 className="text-center text-3xl font-extrabold text-primary mb-6">
          Client Login
        </h2>
        
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-500 text-sm rounded-md">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={credentials.email}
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
            className="w-full bg-accent text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center"
          >
            Sign In
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={onRegisterClick}
              className="font-medium text-accent hover:text-blue-500"
            >
              Register Now
            </button>
          </p>
          
          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Test Client Accounts:</p>
            <p>Email: client1@example.com | Password: pass123</p>
            <p>Email: client2@example.com | Password: pass456</p>
          </div>
          
          <p className="text-xs text-gray-500 mt-4">
            For clients only. Lawyers should use the lawyer portal to login.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ClientLogin;
