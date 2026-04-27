// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDH1DK7IY8AJIrWTUVJqxZUTfmtZx5uOlU",
  authDomain: "event-connect-77535.firebaseapp.com",
  projectId: "event-connect-77535",
  storageBucket: "event-connect-77535.firebasestorage.app",
  messagingSenderId: "601306046372",
  appId: "1:601306046372:web:d2d995531f9fca98d0ab31",
  measurementId: "G-17C3R0F019"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const analytics = getAnalytics(app);

export default app;