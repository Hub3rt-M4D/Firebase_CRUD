// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDqsXMOHSFzyFtctm3qM3KgX96w_jNZs-g",
  authDomain: "fir-base-f40db.firebaseapp.com",
  projectId: "fir-base-f40db",
  storageBucket: "fir-base-f40db.firebasestorage.app",
  messagingSenderId: "866343647527",
  appId: "1:866343647527:web:aead00db16fe4e9e081102"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };