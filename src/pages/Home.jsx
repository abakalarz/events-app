import { useState, useEffect } from "react";
import { apiRequest } from "../api/api";
import EventCard from "../components/EventCard";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await apiRequest("/api/events?limit=200");
        const sorted = data.results.sort((a, b) => new Date(a.date) - new Date(b.date));
        setEvents(sorted);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
  }, []);

  if (loading) return <p className="font-mono text-sm text-muted">Loading events...</p>;
  if (error) return <p className="text-accent">Could not load events: {error}</p>;

  return (
    <>
      <header className="mb-8">
        <h1 className="font-display text-4xl font-semibold text-forest">Upcoming events</h1>
        <p className="mt-1 font-mono text-sm text-muted">{events.length} events in total</p>
      </header>

      {events.length === 0 ? (
        <p className="text-muted">There are no events yet. Sign in and create the first one.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </>
  );
}
