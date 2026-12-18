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
    if (!window.confirm("Delete this event?")) return;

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
  const isOrganizer = user && user.id === event.organizerId;

  return (
    <>
      <Link to="/" className="text-indigo-600 underline">
        ← Back to events
      </Link>
      <h1 className="mt-4 text-3xl font-bold">{event.title}</h1>
      <p className="mt-2 font-semibold text-indigo-600">{date}</p>
      <p className="text-gray-500">{event.location}</p>
      <p className="mt-4 whitespace-pre-line text-gray-700">{event.description}</p>

      {isOrganizer && (
        <>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="mt-6 cursor-pointer rounded border border-red-600 px-4 py-2 text-red-600 disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete event"}
          </button>
          {deleteError && <p className="mt-2 text-red-600">{deleteError}</p>}
        </>
      )}
    </>
  );
}
