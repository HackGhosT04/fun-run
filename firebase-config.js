// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDQPj5PQxzAcvnOLHgFQgdKK4dhFQeDVdE",
  authDomain: "fun-run-d8a7a.firebaseapp.com",
  databaseURL: "https://fun-run-d8a7a-default-rtdb.firebaseio.com",
  projectId: "fun-run-d8a7a",
  storageBucket: "fun-run-d8a7a.firebasestorage.app",
  messagingSenderId: "600673254922",
  appId: "1:600673254922:web:850d49d6ff771a7aaf29f3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);