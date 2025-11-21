// firebase-init.js
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAgfm-GXb87-lId3w93w8G8XNP8Ua-ccss",
  authDomain: "pesa-9b1e1.firebaseapp.com",
  projectId: "pesa-9b1e1",
  storageBucket: "pesa-9b1e1.firebasestorage.app",
  messagingSenderId: "733122976299",
  appId: "1:733122976299:web:48c402873a374e3e58686e",
  measurementId: "G-9J4RZZR7LL"
};

// Initialize Firebase only once
const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
getAnalytics(app);

// Make globally available
window.firebaseApp = app;
window.auth = getAuth(app);
window.db = getFirestore(app);

console.log("🔥 Firebase initialized successfully!");
