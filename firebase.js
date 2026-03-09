// firebase.js - Conexión a Firebase (versión modular más reciente ~2026)

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// ←←← Pega AQUÍ tu firebaseConfig que copiaste del panel de Firebase
const firebaseConfig = {
  apiKey:            "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain:        "tu-proyecto-12345.firebaseapp.com",
  projectId:         "tu-proyecto-12345",
  storageBucket:     "tu-proyecto-12345.appspot.com",
  messagingSenderId: "123456789012",
  appId:             "1:123456789012:web:abcdef1234567890abcdef"
};
// ↑↑↑ Reemplaza todo este objeto con el tuyo real

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta la base de datos Firestore
export const db = getFirestore(app);

// Opcional: si más adelante usas Authentication, Storage, etc. puedes agregar:
// import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
// export const auth = getAuth(app);
