// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOlImdSfTFXVm6SfBlO80P-kOcji_T_5k",
  authDomain: "mini-project-e46c2.firebaseapp.com",
  projectId: "mini-project-e46c2",
  storageBucket: "mini-project-e46c2.firebasestorage.app",
  messagingSenderId: "851356092890",
  appId: "1:851356092890:web:b15d4302c2309ec8e698e3",
  measurementId: "G-JVH3WLQXWD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);