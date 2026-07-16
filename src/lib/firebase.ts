import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "idyllic-circlet-pk91c",
  appId: "1:792388211697:web:58f0738c870da29c3d2a50",
  apiKey: "AIzaSyDO3oDquup-jjn6Fu9dRfy8onDZHeV2Mdk",
  authDomain: "idyllic-circlet-pk91c.firebaseapp.com",
  storageBucket: "idyllic-circlet-pk91c.firebasestorage.app",
  messagingSenderId: "792388211697"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with specific database ID
const db = getFirestore(app, "ai-studio-38a7b7d3-ef6c-4fc3-8edb-a25ff2c5be3a");

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, db, auth, googleProvider, signInWithPopup, signOut };
