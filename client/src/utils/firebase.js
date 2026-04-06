
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "aiinterview-37856.firebaseapp.com",
  projectId: "aiinterview-37856",
  storageBucket: "aiinterview-37856.firebasestorage.app",
  messagingSenderId: "70741532505",
  appId: "1:70741532505:web:4455a45b8b62608fb7b648",
  measurementId: "G-FNH1H5J85P"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}