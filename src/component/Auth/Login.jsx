import React, { useState } from "react";

const INITAL_FORMDATA = {
  email: "",
  password: "",
};

const Login = ({handleLogin}) => {
  
  const [formdata, setFormdata] = useState(INITAL_FORMDATA);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(formdata.email,formdata.password)
    console.log(formdata);
    setFormdata(INITAL_FORMDATA);
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div className="w-full max-w-md rounded-2xl bg-white/10 backdrop-blur-lg shadow-2xl border border-gray-700 p-8">
        <h2 className="text-3xl font-bold text-center text-white mb-8">
          Welcome Back 👋
        </h2>

        <form
          className="flex flex-col space-y-5"
          onSubmit={(e) => submitHandler(e)}
        >
          <input
            className="text-white bg-transparent border-2 border-emerald-500 py-3 px-4 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
            value={formdata.email}
            name="email"
            type="email"
            placeholder="Enter your email"
            onChange={handleChange}
          />

          <input
            className="text-white bg-transparent border-2 border-emerald-500 py-3 px-4 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
            value={formdata.password}
            name="password"
            type="password"
            placeholder="Enter your password"
            onChange={handleChange}
          />

          <button
            type="submit"
            className="mt-4 w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 transition-transform transform hover:scale-105 shadow-lg"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-400 mt-6 text-sm">
          Don’t have an account?{" "}
          <span className="text-emerald-400 cursor-pointer hover:underline">
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
