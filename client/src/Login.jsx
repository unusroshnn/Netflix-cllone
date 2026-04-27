import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      if (res.data.success) {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
   <div className="min-h-screen bg-gradient-to-b from-[#3b0a0a] via-black to-black text-white">
{/* Top Navbar */} 
<div className="w-full h-16 flex items-center px-10 border-b border-gray-800"> 
  <h1 className="text-red-600 text-2xl font-bold">NETFLIX</h1> 
  </div>
  

  {/* Login Form */}
  <div className="flex items-center justify-center mt-20">
    <div className="p-10 rounded w-96">

      <h1 className="text-3xl font-semibold mb-6">Sign In</h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <input
          type="email"
          placeholder="Email or phone number"
          className="p-3 rounded border bg-black border border-gray-600 text-white placeholder-gray-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="p-3 rounded border bg-black border border-gray-600 text-white placeholder-gray-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-red-600 text-white p-3 rounded font-semibold hover:bg-red-700">
          Sign In
        </button>

      </form>
    </div>
  </div>
</div>
  );
}