
import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyDzQkdjsS1yTYryhsMEMenuw4h-6f5kE_Y",
  authDomain: "emsabav-documentos.firebaseapp.com",
  projectId: "emsabav-documentos",
  storageBucket: "emsabav-documentos.firebasestorage.app",
  messagingSenderId: "1040248786597",
  appId: "1:1040248786597:web:8c9959bca4d85d660ac74c",
  measurementId: "G-R8DMSFB23M"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
