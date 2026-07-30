import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAG0WiZEuSK718GW7lknbCgrQSqXRPXqW8",
  authDomain: "kavach-e4ee1.firebaseapp.com",
  projectId: "kavach-e4ee1",
  storageBucket: "kavach-e4ee1.firebasestorage.app",
  messagingSenderId: "757329480515",
  appId: "1:757329480515:web:f9922e5d79404b91e37df6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {
  app,
  auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
};

