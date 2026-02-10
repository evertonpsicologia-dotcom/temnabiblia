"use client";

import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAuVy0mS0SLx-1vXh7XZblmvfLVArz-ypQ",
  authDomain: "temnabiblia.firebaseapp.com",
  projectId: "temnabiblia",
  storageBucket: "temnabiblia.firebasestorage.app",
  messagingSenderId: "52895841484",
  appId: "1:52895841484:web:c54a04ebf318e7c07b9669",
  measurementId: "G-NCMNE8Q4TV"
};

// Inicializar Firebase (evita reinicializar)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Serviços do Firebase
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Analytics (apenas no cliente)
export const analytics = typeof window !== "undefined" && isSupported() 
  ? getAnalytics(app) 
  : null;

export default app;