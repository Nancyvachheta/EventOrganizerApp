// src/config/firebaseConfig.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC0vtLbfbYTdQG_-fjtaO9mBZ8TQ_tNCpA",
  authDomain: "event-c23c2.firebaseapp.com",
  projectId: "event-c23c2",
  storageBucket: "event-c23c2.firebasestorage.app",
  messagingSenderId: "162208246465",
  appId: "1:162208246465:web:3eaf15e062bc4dc67d8240"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// ✅ Set up Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Initialize Firestore
const db = getFirestore(app);

export { auth, db };
