import { Link } from "react-router";

export default function EventCard({ event }) {
  const date = new Date(event.date).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <Link
      to={`/events/${event.id}`}
      className="flex h-full flex-col gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <p className="text-sm font-semibold text-indigo-600">{date}</p>
      <h2 className="text-lg font-bold">{event.title}</h2>
      <p className="text-sm text-gray-500">{event.location}</p>
      <p className="line-clamp-2 text-gray-700">{event.description}</p>
    </Link>
  );
}
