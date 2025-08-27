import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCZwHNWb-8s1B2RCzKsEENRcs5w4GwFfus",
  authDomain: "miniapptodo.firebaseapp.com",
  projectId: "miniapptodo",
  storageBucket: "miniapptodo.firebasestorage.app",
  messagingSenderId: "873522165115",
  appId: "1:873522165115:web:f5bdbb737a10894e64f9de"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };
