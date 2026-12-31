import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAWSvk4TpwN0RAXay2NwwQJu2IBOqJ5VyI",
  authDomain: "azu-mc.firebaseapp.com",
  projectId: "azu-mc",
  storageBucket: "azu-mc.firebasestorage.app",
  messagingSenderId: "563878665924",
  appId: "1:563878665924:web:715578d06f29f09d68f391",
  measurementId: "G-0CCHCR370J"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

console.info("AzuMC Firebase initialized.");
