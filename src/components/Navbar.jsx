import { Link, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext.jsx";
import { useContext } from "react";

export default function Navbar() {
  const { token, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogOut() {
    logOut();
    navigate("/");
  }

  return (
    <header className="border-b border-line bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4">
        <Link to="/" className="mr-auto font-display text-2xl font-semibold text-forest">
          Events Scheduler
        </Link>

        {token ? (
          <>
            <Link to="/create-event" className="py-1 text-muted hover:text-ink">
              Create event
            </Link>
            <button type="button" onClick={handleLogOut} className="cursor-pointer py-1 text-muted hover:text-ink">
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link to="/signin" className="py-1 text-muted hover:text-ink">
              Sign in
            </Link>
            <Link to="/signup" className="rounded bg-accent px-4 py-1.5 font-semibold text-white hover:bg-accent-dark">
              Sign up
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
