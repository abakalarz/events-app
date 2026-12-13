import { Link } from 'react-router';

export default function Navbar() {
  return (
    <nav className="flex flex-wrap gap-4 border-b p-4">
      <Link to="/" className="mr-auto font-bold">Events</Link>
      <Link to="/create-event">Create event</Link>
      <Link to="/signin">Sign in</Link>
      <Link to="/signup">Sign up</Link>
    </nav>
  );
}
