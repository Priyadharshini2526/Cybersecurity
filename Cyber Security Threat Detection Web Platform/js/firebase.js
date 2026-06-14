import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getDatabase,
  ref,
  push,
  onValue
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAcPJbY9ZcfZyqXa-h_kTkxEBvN16q39h4",
  authDomain: "websitecybersecurity.firebaseapp.com",
  databaseURL: "https://websitecybersecurity-default-rtdb.firebaseio.com",
  projectId: "websitecybersecurity",
  storageBucket: "websitecybersecurity.firebasestorage.app",
  messagingSenderId: "37901700192",
  appId: "1:37901700192:web:08971882822fc7e4614705",
  measurementId: "G-K7717VQGH7"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, push, onValue };
