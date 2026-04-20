import React, { createContext, useContext, useEffect, useState } from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

import { auth } from "../services/firebase";

// Create Context
const AuthContext = createContext();

// Custom Hook
export const useAuth = () => useContext(AuthContext);

// Provider
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Signup
  const signup = async (name, email, password) => {
    const response = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(response.user, {
      displayName: name,
    });

    return response.user;
  };

  // Login
  const login = async (email, password) => {
    const response = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    return response.user;
  };

  // Logout
  const logout = async () => {
    await signOut(auth);
  };

  // Keep User Logged In
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    user,
    signup,
    login,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}