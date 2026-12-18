import { Link, useNavigate, useParams } from "react-router";
import { useContext, useEffect, useState } from "react";
import { apiRequest } from "../api/api";
import { AuthContext } from "../context/AuthContext.jsx";

export default function EventDetails() {
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadEvent() {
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
    loadEvent();
  }, [id]);

  async function handleDelete() {
    if (!window.confirm("Delete this event? This cannot be undone.")) return;

    setDeleteError("");
    setDeleting(true);
    try {
      await apiRequest(`/api/events/${id}`, { method: "DELETE" });
      navigate("/");
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeleting(false);
    }
  }

  if (loading) return <p className="font-mono text-sm text-muted">Loading...</p>;
  if (error) {
    return (
      <>
        <p className="text-accent">{error}</p>
        <Link to="/" className="mt-4 inline-block font-mono text-sm text-muted hover:text-accent">
          ← Back to events
        </Link>
      </>
    );
  }

  const date = new Date(event.date).toLocaleString("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
  });
  const isOrganizer = user && user.id === event.organizerId;

  return (
    <article className="mx-auto max-w-2xl">
      <Link to="/" className="font-mono text-sm text-muted hover:text-accent">
        ← Back to events
      </Link>
      <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-forest">{event.title}</h1>
      <p className="mt-3 font-mono text-sm text-muted">
        {date} · {event.location}
      </p>
      <hr className="my-6 border-line" />
      {event.description && <p className="whitespace-pre-line text-lg leading-relaxed">{event.description}</p>}

      {isOrganizer && (
        <>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="mt-10 cursor-pointer rounded border border-accent px-4 py-2 text-accent hover:bg-accent hover:text-white disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete event"}
          </button>
          {deleteError && <p className="mt-2 text-accent">{deleteError}</p>}
        </>
      )}
    </article>
  );
}
