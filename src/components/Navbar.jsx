import { Link, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";

export default function Navbar() {
  const { token, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogOut() {
    logOut();
    navigate("/");
  }

  return (
    <nav className="flex flex-wrap gap-4 border-b p-4">
      <Link to="/" className="mr-auto font-bold">
        Events
      </Link>

      {token ? (
        <>
          <Link to="/create-event">Create event</Link>
          <button type="button" onClick={handleLogOut} className="cursor-pointer">
            Sign out
          </button>
        </>
      ) : (
        <>
          <Link to="/signin">Sign in</Link>
          <Link to="/signup">Sign up</Link>
        </>
      )}
    </nav>
  );
}
