import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useMemo,
} from "react";

import {
  collection,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../services/firebase";
import localEvents from "../data/localEvents";

// Create Context
const EventContext = createContext();

// Custom Hook
export const useEvents = () => useContext(EventContext);

// Provider
export function EventProvider({ children }) {
  const [firebaseEvents, setFirebaseEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Real-time listener for Firebase events
  useEffect(() => {
    const q = query(
      collection(db, "events"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const allEvents = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setFirebaseEvents(allEvents);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching events:", error);
        // Even if Firebase fails, show local events
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  // Merge Firebase events (first) with local events — deduplicate by id
  const events = useMemo(() => {
    const firebaseIds = new Set(firebaseEvents.map((e) => e.id));
    const uniqueLocalEvents = localEvents.filter((e) => !firebaseIds.has(e.id));
    return [...firebaseEvents, ...uniqueLocalEvents];
  }, [firebaseEvents]);

  // Categories derived from merged events
  const categories = useMemo(() => {
    const list = events.map((event) => event.category);
    return ["All", ...new Set(list)];
  }, [events]);

  const value = {
    events,
    loading,
    categories,
  };

  return (
    <EventContext.Provider value={value}>
      {children}
    </EventContext.Provider>
  );
}
