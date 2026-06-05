// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCSZL0BEbkf8Nw8D1ruumvXrjAevZnECQs",
  authDomain: "incluivagas.firebaseapp.com",
  projectId: "incluivagas",
  storageBucket: "incluivagas.firebasestorage.app",
  messagingSenderId: "758996141046",
  appId: "1:758996141046:web:a4de592d45f5f14ee73dd7",
  measurementId: "G-1BKZPZNMZE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };