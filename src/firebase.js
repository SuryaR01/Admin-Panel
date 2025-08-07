import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAoMav5I_YYxRGulou5g5rF1ydLCsG_8qc",
  authDomain: "fashiondressshop-f2cec.firebaseapp.com",
  projectId: "fashiondressshop-f2cec",
  storageBucket: "fashiondressshop-f2cec.firebasestorage.app",
  messagingSenderId: "420894332492",
  appId: "1:420894332492:web:2e1171ce674ffe3ab086e9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

export { app,auth, db };