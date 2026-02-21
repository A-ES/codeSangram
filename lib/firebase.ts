import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBjV63L2Mp0OSBpH597gHgfSDeWQnft3yM",
    authDomain: "assistant-61303.firebaseapp.com",
    projectId: "assistant-61303",
    storageBucket: "assistant-61303.firebasestorage.app",
    messagingSenderId: "428287587705",
    appId: "1:428287587705:web:3c03361f528527e1da2ba8"
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };
