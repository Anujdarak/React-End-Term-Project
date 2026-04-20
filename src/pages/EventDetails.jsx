import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  doc,
  onSnapshot,
  updateDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";

import { db } from "../services/firebase";
import { useAuth } from "../context/AuthContext";

export default function EventDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [event, setEvent] = useState(null);
  const [loadingAction, setLoadingAction] = useState(false);

  // Real-time listener for this specific event
  useEffect(() => {
    const ref = doc(db, "events", id);
    const unsubscribe = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        setEvent({ id: snap.id, ...snap.data() });
      }
    });
    return unsubscribe;
  }, [id]);

  if (!event) {
    return (
      <div className="container-custom py-20 text-center">
        Loading event...
      </div>
    );
  }

  const likes = event.likes || [];
  const rsvps = event.rsvps || [];

  const isOwner = user && event.createdBy === user.uid;
  const isLiked = user && likes.includes(user.uid);
  const isJoined = user && rsvps.includes(user.uid);

  const handleLike = async () => {
    if (!user) return alert("Login first");
    if (isOwner) return alert("You cannot like your own event.");
    try {
      setLoadingAction(true);
      const ref = doc(db, "events", event.id);
      await updateDoc(ref, {
        likes: isLiked ? arrayRemove(user.uid) : arrayUnion(user.uid),
      });
    } catch (error) {
      console.log(error);
    }
    setLoadingAction(false);
  };

  const handleRSVP = async () => {
    if (!user) return alert("Login first");
    if (isOwner) return alert("You cannot join your own event.");
    try {
      setLoadingAction(true);
      const ref = doc(db, "events", event.id);
      await updateDoc(ref, {
        rsvps: isJoined ? arrayRemove(user.uid) : arrayUnion(user.uid),
      });
    } catch (error) {
      console.log(error);
    }
    setLoadingAction(false);
  };

  return (
    <div className="container-custom py-10">
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <img
          src={
            event.image ||
            "https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
          }
          alt={event.title}
          className="w-full h-[420px] object-cover rounded-3xl"
        />

        <div>
          <span className="bg-blue-600 px-3 py-1 rounded-full text-sm">
            {event.category}
          </span>

          <h1 className="text-4xl font-bold mt-4 mb-4">
            {event.title}
          </h1>

          <p className="text-slate-300 leading-7 mb-6">
            {event.description}
          </p>

          <div className="space-y-3 text-slate-400 mb-8">
            <p>📍 {event.location}</p>
            <p>📅 {event.date}</p>
            <p>❤️ {likes.length} Likes</p>
            <p>👥 {rsvps.length} Joined</p>
          </div>

          {isOwner ? (
            <div className="bg-blue-600/20 text-blue-400 px-4 py-2 rounded-xl mb-4 text-sm">
              ✅ You created this event
            </div>
          ) : (
            <div className="flex gap-4 flex-wrap">
              <button
                onClick={handleLike}
                disabled={loadingAction}
                className="btn-primary"
              >
                {isLiked ? "Unlike ❤️" : "Like 🤍"}
              </button>

              <button
                onClick={handleRSVP}
                disabled={loadingAction}
                className="btn-secondary"
              >
                {isJoined ? "Cancel RSVP" : "Join Event"}
              </button>
            </div>
          )}

          {!user && (
            <p className="text-sm text-slate-500 mt-4">
              Login to like or join event.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}