import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";




const firebaseConfig = {
  apiKey: "AIzaSyBf88ZYha9BrMTntuKx-T-L2VRC9AdN580",
  authDomain: "task7-a811b.firebaseapp.com",
  projectId: "task7-a811b",
  storageBucket: "task7-a811b.firebasestorage.app",
  messagingSenderId: "843536971217",
  appId: "1:843536971217:web:a3a560114094d12755dcf0",
  measurementId: "G-BCG5NLS93T"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
