import { Link } from "react-router";

export default function NotFound() {
  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-forest">Page not found</h1>
      <p className="mt-2 text-muted">This page does not exist or has been moved.</p>
      <Link to="/" className="mt-6 inline-block text-accent underline">
        Back to events
      </Link>
    </>
  );
}
