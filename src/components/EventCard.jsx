import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function EventCard({ event }) {
  const { user } = useAuth();

  const likesCount = event.likes?.length || 0;
  const rsvpCount = event.rsvps?.length || 0;

  const isLiked = user && event.likes?.includes(user.uid);
  const isJoined = user && event.rsvps?.includes(user.uid);

  return (
    <div className="card hover:scale-[1.02] transition duration-300 overflow-hidden">
      {/* Image */}
      <img
        src={
          event.image ||
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
        }
        alt={event.title}
        className="w-full h-52 object-cover rounded-xl"
      />

      {/* Content */}
      <div className="mt-4 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xl font-bold line-clamp-1">
            {event.title}
          </h2>

          <span className="text-xs bg-blue-600 px-2 py-1 rounded-full">
            {event.category}
          </span>
        </div>

        <p className="text-slate-400 text-sm line-clamp-2">
          {event.description}
        </p>

        <p className="text-sm text-slate-300">
          📍 {event.location}
        </p>

        <p className="text-sm text-slate-300">
          📅 {event.date}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm pt-2">
          <span className="text-pink-400">
            {isLiked ? "❤️" : "🤍"} {likesCount}
          </span>

          <span className="text-green-400">
            {isJoined ? "✅" : "👥"} {rsvpCount}
          </span>
        </div>

        {/* CTA */}
        <Link
          to={`/event/${event.id}`}
          className="btn-primary block text-center mt-4"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default EventCard;