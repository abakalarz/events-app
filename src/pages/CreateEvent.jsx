import { useState } from "react";
import { useNavigate } from "react-router";
import { apiRequest } from "../api/api";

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
      console.log(response);
      navigate(`/events/${response.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-sm flex-col gap-3">
      <h1 className="text-2xl font-bold">Create event</h1>

      <label className="flex flex-col gap-1">
        Title
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} minLength={3} required className="h-11 rounded border px-3" />
      </label>

      <label className="flex flex-col gap-1">
        Description (optional)
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="rounded border px-3 py-2" />
      </label>

      <label className="flex flex-col gap-1">
        Date and time
        <input type="datetime-local" value={dateAndTime} onChange={(e) => setDateAndTime(e.target.value)} required className="h-11 rounded border px-3" />
      </label>

      <label className="flex flex-col gap-1">
        Location
        <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required className="h-11 rounded border px-3" />
      </label>

      {error && <p className="text-red-600">{error}</p>}

      <button type="submit" disabled={loading} className="h-11 rounded bg-gray-900 text-white disabled:opacity-50">
        {loading ? "Creating event..." : "Create event"}
      </button>
    </form>
  );
}
