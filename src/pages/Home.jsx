import React, { useMemo, useState } from "react";
import { useEvents } from "../context/EventContext";
import EventCard from "../components/EventCard";

export default function Home() {
  const { events, loading, categories } = useEvents();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDate, setSelectedDate] = useState("");

  // Filtered Events
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchSearch = event.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        selectedCategory === "All" ||
        event.category === selectedCategory;

      const matchDate =
        selectedDate === "" || event.date === selectedDate;

      return matchSearch && matchCategory && matchDate;
    });
  }, [events, search, selectedCategory, selectedDate]);

  // Recommended — also filtered, top 3
  const recommendedEvents = useMemo(() => {
    return filteredEvents.slice(0, 3);
  }, [filteredEvents]);

  const isFiltering = search !== "" || selectedCategory !== "All" || selectedDate !== "";

  if (loading) {
    return (
      <div className="container-custom py-20 text-center text-xl">
        Loading events...
      </div>
    );
  }

  return (
    <div className="container-custom py-10">
      {/* Hero */}
      <section className="mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Discover Amazing <span className="text-blue-500">Local Events</span>
        </h1>
        <p className="text-slate-400 mt-4 max-w-2xl">
          Explore meetups, concerts, tech events, workshops and experiences near you.
        </p>
      </section>

      {/* Filters */}
      <section className="grid md:grid-cols-3 gap-4 mb-10">
        <input
          type="text"
          placeholder="Search events..."
          className="input-style"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="input-style"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((item, index) => (
            <option key={index}>{item}</option>
          ))}
        </select>

        <input
          type="date"
          className="input-style"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
      </section>

      {/* Recommended — hidden when filtering */}
      {!isFiltering && (
        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Recommended Events</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {recommendedEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}

      {/* All Events */}
      <section>
        <h2 className="text-2xl font-bold mb-6">
          {isFiltering ? `Search Results (${filteredEvents.length})` : `All Events (${filteredEvents.length})`}
        </h2>

        {filteredEvents.length === 0 ? (
          <div className="card text-center py-10">
            No events found.
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}