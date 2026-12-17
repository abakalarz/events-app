import { Link } from "react-router";

export default function NotFound() {
  return (
    <>
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-gray-600">This page does not exist or has been moved.</p>
      <Link to="/" className="mt-4 inline-block text-indigo-600 underline">
        Back to events
      </Link>
    </>
  );
}
