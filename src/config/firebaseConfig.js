import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyDsTFjLdyKU7GX2FHr13PQR6s3Z4jn0orU",
    authDomain: "geomemories-67cd5.firebaseapp.com",
    projectId: "geomemories-67cd5",
    storageBucket: "geomemories-67cd5.firebasestorage.app",
    messagingSenderId: "896035229606",
    appId: "1:896035229606:web:5843d75a05991471c3c967"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar y exportar la base de datos (Firestore)
export const db = getFirestore(app);

// Inicializar y exportar el storage (para las fotos)
export const storage = getStorage(app);

// Exportamos la app por si se necesita después
export default app;