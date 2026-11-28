import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAR_EGu4wBhP-_W_R0VUwAHFW6QSmRRRGA",
  authDomain: "disaster-preparedness-app-2026.firebaseapp.com",
  projectId: "disaster-preparedness-app-2026",
  storageBucket: "disaster-preparedness-app-2026.firebasestorage.app",
  messagingSenderId: "579205517500",
  appId: "1:579205517500:web:8916f5ffd99dd3e78600b9",
  measurementId: "G-FS721LSJXT"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };