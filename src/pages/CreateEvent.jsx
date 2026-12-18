import { useState } from "react";
import { useNavigate } from "react-router";
import { apiRequest } from "../api/api";

const inputClass =
  "w-full border-b border-ink/40 bg-transparent py-2 text-base text-ink focus:border-accent";

export default function CreateEvent() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dateAndTime, setDateAndTime] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const date = new Date(dateAndTime).toISOString();
      const newEvent = { title, date, location };
      if (description) {
        newEvent.description = description;
      }
      const response = await apiRequest("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEvent),
      });
      navigate(`/events/${response.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-lg flex-col gap-6 rounded-lg border border-line bg-white p-8">
      <header>
        <h1 className="font-display text-3xl font-semibold text-forest">Create event</h1>
        <p className="mt-1 text-muted">Fill it in like an invitation. The rest takes care of itself.</p>
      </header>

      <label className="flex flex-col gap-1 text-sm text-muted">
        Title
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} minLength={3} required className={inputClass} />
      </label>

      <label className="flex flex-col gap-1 text-sm text-muted">
        Description (optional)
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className={inputClass} />
      </label>

      <label className="flex flex-col gap-1 text-sm text-muted">
        Date and time
        <input type="datetime-local" value={dateAndTime} onChange={(e) => setDateAndTime(e.target.value)} required className={inputClass} />
      </label>

      <label className="flex flex-col gap-1 text-sm text-muted">
        Location
        <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required className={inputClass} />
      </label>

      {error && <p className="text-accent">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="h-11 cursor-pointer rounded bg-accent font-semibold text-white hover:bg-accent-dark disabled:opacity-50"
      >
        {loading ? "Creating event..." : "Create event"}
      </button>
    </form>
  );
}
