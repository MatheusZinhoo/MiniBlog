import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDVkvp6shZRJsJwbbY7mwMoPIuVjLd43AM",
  authDomain: "miniblog-4f680.firebaseapp.com",
  projectId: "miniblog-4f680",
  storageBucket: "miniblog-4f680.firebasestorage.app",
  messagingSenderId: "651512892861",
  appId: "1:651512892861:web:603731e21b8f32530656d4"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };