import { Link } from "react-router";

export default function EventCard({ event }) {
  const date = new Date(event.date).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <Link
      to={`/events/${event.id}`}
      className="group flex h-full flex-col gap-2 rounded-md border border-line bg-white p-5 transition-colors hover:border-forest"
    >
      <h2 className="font-display text-xl font-semibold leading-snug text-forest group-hover:text-accent">
        {event.title}
      </h2>
      <p className="font-mono text-xs text-muted">
        {date} · {event.location}
      </p>
      {event.description && <p className="line-clamp-2 text-ink/80">{event.description}</p>}
    </Link>
  );
}
