// firebase-init.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyASiebd3Qi0Gy4N3FOKRerQ2neExpYk1KM",
  authDomain: "bepoasevoting.firebaseapp.com",
  projectId: "bepoasevoting",
  storageBucket: "bepoasevoting.firebasestorage.app",
  messagingSenderId: "545965595989",
  appId: "1:545965595989:web:cb8bd9ccf77458b3e023dc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);