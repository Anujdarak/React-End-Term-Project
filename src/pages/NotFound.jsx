import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-xl">
        <h1 className="text-7xl md:text-9xl font-extrabold text-blue-500">
          404
        </h1>

        <h2 className="text-3xl md:text-4xl font-bold mt-4">
          Page Not Found
        </h2>

        <p className="text-slate-400 mt-4 mb-8">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}