import { Link, useNavigate } from "react-router";
import { apiRequest } from "../api/api";
import { useState } from "react";

export default function SignIn() {
  // TODO: form, POST /api/auth/login, save token, go to /

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSignin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userData = { email, password };
      const response = await apiRequest("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      localStorage.setItem("token", response.token);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSignin} className="mx-auto flex max-w-sm flex-col gap-3">
      <h1 className="text-2xl font-bold">Sign in</h1>

      <label className="flex flex-col gap-1">
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 rounded border px-3" required />
      </label>

      <label className="flex flex-col gap-1">
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          maxLength={50}
          className="h-11 rounded border px-3"
          required
        />
      </label>

      {error && <p className="text-red-600">{error}</p>}

      <button type="submit" disabled={loading} className="h-11 rounded bg-gray-900 text-white disabled:opacity-50">
        {loading ? "Loading in..." : "Log in"}
      </button>

      <p>
        No account yet?{" "}
        <Link to="/signup" className="text-indigo-600 underline">
          Sign up
        </Link>
      </p>
    </form>
  );
}
