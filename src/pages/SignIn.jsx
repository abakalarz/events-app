import { Link, useNavigate } from "react-router";
import { apiRequest } from "../api/api";
import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

const inputClass =
  "w-full border-b border-ink/40 bg-transparent py-2 text-base text-ink focus:border-accent";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { logIn } = useContext(AuthContext);
  const navigate = useNavigate();

  async function handleSignIn(e) {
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
      logIn(response.token);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSignIn} className="mx-auto flex max-w-md flex-col gap-6 rounded-lg border border-line bg-white p-8">
      <header>
        <h1 className="font-display text-3xl font-semibold text-forest">Sign in</h1>
        <p className="mt-1 text-muted">Welcome back. Sign in to add and manage events.</p>
      </header>

      <label className="flex flex-col gap-1 text-sm text-muted">
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} required />
      </label>

      <label className="flex flex-col gap-1 text-sm text-muted">
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          maxLength={50}
          className={inputClass}
          required
        />
      </label>

      {error && <p className="text-accent">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="h-11 cursor-pointer rounded bg-accent font-semibold text-white hover:bg-accent-dark disabled:opacity-50"
      >
        {loading ? "Signing in..." : "Sign in"}
      </button>

      <p className="text-center text-sm text-muted">
        No account yet?{" "}
        <Link to="/signup" className="text-accent underline">
          Sign up
        </Link>
      </p>
    </form>
  );
}
