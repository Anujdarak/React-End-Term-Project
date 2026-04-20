import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDZw3K8xAv2b6BCnHOm1sFHS-FrB7UVjz0",
  authDomain: "evently-personal.firebaseapp.com",
  projectId: "evently-personal",
  storageBucket: "evently-personal.firebasestorage.app",
  messagingSenderId: "119853822205",
  appId: "1:119853822205:web:89214dd11059f1ead18e94"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;