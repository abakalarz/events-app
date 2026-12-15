import { Link, useParams } from "react-router";
import { useState, useEffect } from "react";
import { apiRequest } from "../api/api";

export default function EventDetails() {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();

  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await apiRequest(`/api/events/${id}`);
        if (!data) {
          throw new Error("Event not found.");
        }
        setEvent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (loading) return <p>Loading...</p>;
  if (error) {
    return (
      <>
        <p className="text-red-600">{error}</p>
        <Link to="/" className="text-indigo-600 underline">
          Back to events
        </Link>
      </>
    );
  }

  const date = new Date(event.date).toLocaleString("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
  });

  return (
    <>
      <Link to="/" className="text-indigo-600 underline">
        ← Back to events
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{event.title}</h1>
      <p className="mt-2 font-semibold text-indigo-600">{date}</p>
      <p className="text-gray-500">{event.location}</p>
      <p className="mt-4 whitespace-pre-line text-gray-700">{event.description}</p>
    </>
  );
}
