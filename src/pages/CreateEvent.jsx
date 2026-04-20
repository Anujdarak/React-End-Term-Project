import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../services/firebase";
import { useAuth } from "../context/AuthContext";

export default function CreateEvent() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    category: "Tech",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addDoc(collection(db, "events"), {
      ...formData,
      createdBy: user.uid,
      likes: [],
      rsvps: [],
      createdAt: serverTimestamp(),
    });

    navigate("/");
  };

  return (
    <div className="container-custom py-10">
      <div className="card max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Create Event
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="title"
            placeholder="Title"
            className="input-style"
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Description"
            className="input-style"
            onChange={handleChange}
          />

          <input
            type="date"
            name="date"
            className="input-style"
            onChange={handleChange}
          />

          <input
            name="location"
            placeholder="Location"
            className="input-style"
            onChange={handleChange}
          />

          <input
            name="image"
            placeholder="Image URL"
            className="input-style"
            onChange={handleChange}
          />

          <select
            name="category"
            className="input-style"
            onChange={handleChange}
          >
            <option>Tech</option>
            <option>Music</option>
            <option>Sports</option>
          </select>

          <button className="btn-primary w-full">
            Create Event
          </button>
        </form>
      </div>
    </div>
  );
}