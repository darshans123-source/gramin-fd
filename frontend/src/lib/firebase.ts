import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA_EsKsPe71QQsLzi8sO5xNkBEm1SIiT-w",
  authDomain: "gen-lang-client-0151290311.firebaseapp.com",
  projectId: "gen-lang-client-0151290311",
  storageBucket: "gen-lang-client-0151290311.firebasestorage.app",
  messagingSenderId: "985130855014",
  appId: "1:985130855014:web:d197ccac802e726e519ba7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
