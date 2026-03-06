import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCneirIWTBpNc0AqT2fQYYt-inF3XoPnew",
  authDomain: "hospitalaisupport-d2bbb.firebaseapp.com",
  projectId: "hospitalaisupport-d2bbb",
  storageBucket: "hospitalaisupport-d2bbb.firebasestorage.app",
  messagingSenderId: "267396263595",
  appId: "1:267396263595:web:a115dc5d830010d022d1ee",
  measurementId: "G-5DVQEVW0QT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Analytics
export const analytics = getAnalytics(app);

// Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);

export default app;