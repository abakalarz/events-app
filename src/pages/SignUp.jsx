import { Link, useNavigate } from "react-router";
import { apiRequest } from "../api/api";
import { useState } from "react";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const userData = { email, password };
      if (name) {
        userData.name = name;
      }
      await apiRequest("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      navigate("/signin");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-sm flex-col gap-3">
      <h1 className="text-2xl font-bold">Sign up</h1>

      <label className="flex flex-col gap-1">
        Name (optional)
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="h-11 rounded border px-3" />
      </label>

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
        {loading ? "Creating account..." : "Create account"}
      </button>

      <p>
        Already have an account?{" "}
        <Link to="/signin" className="text-indigo-600 underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
