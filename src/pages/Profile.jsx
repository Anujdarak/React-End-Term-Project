import React, { useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { useEvents } from "../context/EventContext";
import EventCard from "../components/EventCard";

export default function Profile() {
  const { user } = useAuth();
  const { events } = useEvents();

  // Created Events
  const createdEvents = useMemo(() => {
    return events.filter(
      (event) => event.createdBy === user?.uid
    );
  }, [events, user]);

  // Joined Events
  const joinedEvents = useMemo(() => {
    return events.filter((event) =>
      event.rsvps?.includes(user?.uid)
    );
  }, [events, user]);

  // Liked / Saved Events
  const savedEvents = useMemo(() => {
    return events.filter((event) =>
      event.likes?.includes(user?.uid)
    );
  }, [events, user]);

  return (
    <div className="container-custom py-10">
      {/* Header */}
      <div className="card mb-10">
        <h1 className="text-4xl font-bold mb-2">
          {user?.displayName || "User"}
        </h1>

        <p className="text-slate-400">
          {user?.email}
        </p>

        <div className="grid grid-cols-3 gap-4 mt-6 text-center">
          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="text-2xl font-bold">
              {createdEvents.length}
            </h3>
            <p className="text-sm text-slate-400">Created</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="text-2xl font-bold">
              {joinedEvents.length}
            </h3>
            <p className="text-sm text-slate-400">Joined</p>
          </div>

          <div className="bg-slate-800 rounded-xl p-4">
            <h3 className="text-2xl font-bold">
              {savedEvents.length}
            </h3>
            <p className="text-sm text-slate-400">Saved</p>
          </div>
        </div>
      </div>

      {/* Created Events */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">
          My Created Events
        </h2>

        {createdEvents.length === 0 ? (
          <div className="card">No created events yet.</div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {createdEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* Joined Events */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">
          Joined Events
        </h2>

        {joinedEvents.length === 0 ? (
          <div className="card">No joined events yet.</div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {joinedEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>

      {/* Saved Events */}
      <section>
        <h2 className="text-2xl font-bold mb-6">
          Saved Events
        </h2>

        {savedEvents.length === 0 ? (
          <div className="card">No saved events yet.</div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {savedEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}