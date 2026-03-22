import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};
    if (!form.email) newErrors.email = "Please enter email";
    if (!form.password) newErrors.password = "Please enter password";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Login Successful ✅");
    }
  };

  return (
   <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-blue-400 to-green-400">
      {/* Top Heading */}
      <div className="text-center text-white mb-6">
        <h1 className="text-xl font-semibold flex items-center justify-center gap-2">
          💙 Little Dreamers Daycare
        </h1>
        <p className="text-sm opacity-90">
          Welcome back! Please sign in to continue.
        </p>
      </div>

      {/* Card */}
      <form
        onSubmit={handleSubmit}
        className="w-[360px] bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-6"
      >
        {/* Change Role */}
        <p
          className="text-sm text-gray-500 mb-2 cursor-pointer hover:text-black"
          onClick={() => navigate("/")}
        >
          ← Change Role
        </p>

        {/* Title */}
        <h2 className="text-center text-lg font-semibold text-gray-700 mb-4">
          👤 Staff Login
        </h2>

        {/* Email */}
        <label className="text-sm text-gray-600">Email</label>
        <input
          type="email"
          name="email"
          placeholder="your.email@example.com"
          value={form.email}
          onChange={handleChange}
          className="w-full mt-1 mb-2 px-3 py-2 rounded-lg bg-gray-100 border focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {errors.email && (
          <p className="text-red-500 text-xs">{errors.email}</p>
        )}

        {/* Password */}
        <label className="text-sm text-gray-600">Password</label>
        <div className="relative">
          <input
            type="password"
            name="password"
            placeholder="********"
            value={form.password}
            onChange={handleChange}
            className="w-full mt-1 mb-2 px-3 py-2 rounded-lg bg-gray-100 border focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <span className="absolute right-3 top-2.5 text-gray-400 cursor-pointer">
            👁
          </span>
        </div>
        {errors.password && (
          <p className="text-red-500 text-xs">{errors.password}</p>
        )}

        {/* Row */}
        <div className="flex justify-between items-center text-sm mt-2">
          <label className="flex items-center gap-1 text-gray-600">
            <input type="checkbox" />
            Remember me
          </label>
          <span className="text-blue-600 cursor-pointer hover:underline">
            Forgot password?
          </span>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full mt-4 py-2 rounded-full text-white bg-gradient-to-r from-blue-500 to-blue-700 hover:scale-105 transition-all duration-300"
        >
          Sign In
        </button>

        {/* Bottom Text */}
        <p className="text-center text-xs text-gray-500 mt-4">
          Demo credentials: Use any email/password combination
        </p>
      </form>
    </div>
  );
};

export default Signup;