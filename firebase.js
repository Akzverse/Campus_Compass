// firebase.js (PLAIN HTML VERSION – CORRECT)

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDmM8TKs_fde7Z-nMTYj56HHzjjeb41A-U",
  authDomain: "campuscompass-483013.firebaseapp.com",
  projectId: "campuscompass-483013",
  storageBucket: "campuscompass-483013.appspot.com",
  messagingSenderId: "756838656274",
  appId: "1:756838656274:web:01c2618fb78dca37542bcb",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
