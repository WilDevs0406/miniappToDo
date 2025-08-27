// Importamos lo necesario de Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuración de tu app, copiada de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCZwHNWb-8s1B2RCzKsEENRcs5w4GwFfus",
  authDomain: "miniapptodo.firebaseapp.com",
  projectId: "miniapptodo",
  storageBucket: "miniapptodo.firebasestorage.app",
  messagingSenderId: "873522165115",
  appId: "1:873522165115:web:f5bdbb737a10894e64f9de"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Inicializamos Firestore (base de datos)
const db = getFirestore(app);

// Exportamos la conexión para usarla en la app
export { db };