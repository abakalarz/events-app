import { Link, useNavigate } from "react-router";
import { apiRequest } from "../api/api";
import { useState } from "react";

const inputClass =
  "w-full border-b border-ink/40 bg-transparent py-2 text-base text-ink focus:border-accent";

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
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-6 rounded-lg border border-line bg-white p-8">
      <header>
        <h1 className="font-display text-3xl font-semibold text-forest">Sign up</h1>
        <p className="mt-1 text-muted">A few details and you can add your own events.</p>
      </header>

      <label className="flex flex-col gap-1 text-sm text-muted">
        Name (optional)
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
      </label>

      <label className="flex flex-col gap-1 text-sm text-muted">
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} required />
      </label>

      <label className="flex flex-col gap-1 text-sm text-muted">
        Password (8–50 characters)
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
        {loading ? "Creating account..." : "Create account"}
      </button>

      <p className="text-center text-sm text-muted">
        Already have an account?{" "}
        <Link to="/signin" className="text-accent underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
