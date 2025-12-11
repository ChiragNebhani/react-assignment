import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyAAFSgsb25fZJEAdA4PTp5pDnnJXuyP9f8",
  authDomain: "react-assignment-chirag.firebaseapp.com",
  projectId: "react-assignment-chirag",
  storageBucket: "react-assignment-chirag.firebasestorage.app",
  messagingSenderId: "406027769346",
  appId: "1:406027769346:web:56c3781aa3580a0284f91b"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
