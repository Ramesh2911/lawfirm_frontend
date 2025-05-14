import React, { useState } from "react";
import { Lock, User, LogIn } from "lucide-react";
import { authenticateUser } from "../utils/auth";

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [loginType, setLoginType] = useState("client");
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

  const handleSubmit = () => {
    // Attempt to authenticate
    const authResult = authenticateUser(
      credentials.username,
      credentials.password,
      loginType
    );

    if (authResult.authenticated) {
      // Clear any previous errors
      setError("");
      // Call parent component's login handler with user details
      onLogin({
        ...credentials,
        type: loginType,
        user: authResult.user,
      });
    } else {
      // Set error message if authentication fails
      setError(authResult.error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="bg-white shadow-md rounded-lg p-8">
          <h2 className="text-center text-3xl font-extrabold text-primary mb-6">
            Legal Consultation Portal
          </h2>

          {/* Login Type Selector */}
          <div className="flex justify-center mb-6">
            <div className="bg-gray-100 rounded-full p-1 flex space-x-2">
              <button
                type="button"
                onClick={() => setLoginType("client")}
                className={`px-4 py-2 rounded-full transition-colors duration-300 ${
                  loginType === "client"
                    ? "bg-accent text-white"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
              >
                Client
              </button>
              <button
                type="button"
                onClick={() => setLoginType("lawyer")}
                className={`px-4 py-2 rounded-full transition-colors duration-300 ${
                  loginType === "lawyer"
                    ? "bg-accent text-white"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
              >
                Lawyer
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 text-center text-red-600 bg-red-50 p-2 rounded">
              {error}
            </div>
          )}

          {/* Login Form */}
          <div className="space-y-6">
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
                type="password"
                name="password"
                placeholder="Password"
                required
                value={credentials.password}
                onChange={handleChange}
                className="pl-10 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              className="w-full bg-accent text-white py-2 px-4 rounded-md hover:bg-blue-600 transition duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center"
            >
              <LogIn className="mr-2 h-5 w-5" />
              Login
            </button>
          </div>

          {/* Helpful Login Information */}
          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Test Logins:</p>
            <p>Clients: client1/pass123, client2/pass456</p>
            <p>Lawyers: lawyer1/pass123, lawyer2/pass456</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
