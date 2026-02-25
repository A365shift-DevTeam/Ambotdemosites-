import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCHpWXcBAjKXw9OfUJushd-PltgqwyNSKU",
    authDomain: "fir-animation-e0397.firebaseapp.com",
    projectId: "fir-animation-e0397",
    storageBucket: "fir-animation-e0397.firebasestorage.app",
    messagingSenderId: "1076423927308",
    appId: "1:1076423927308:web:57545957a08fb18a25b029"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
