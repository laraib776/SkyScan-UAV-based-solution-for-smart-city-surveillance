// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDdYSxsvQizQVrbp78bWoRsdPyzjeofo_c",
    authDomain: "traffic-monitoring-app-9119f.firebaseapp.com",
    projectId: "traffic-monitoring-app-9119f",
    storageBucket: "traffic-monitoring-app-9119f.firebasestorage.app",
    messagingSenderId: "307382625499",
    appId: "1:307382625499:web:40ed644f8af537b28d98fe",
    measurementId: "G-YSQM2WS7M9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db, createUserWithEmailAndPassword, signInWithEmailAndPassword, setDoc,doc };

// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyDdYSxsvQizQVrbp78bWoRsdPyzjeofo_c",
//   authDomain: "traffic-monitoring-app-9119f.firebaseapp.com",
//   projectId: "traffic-monitoring-app-9119f",
//   storageBucket: "traffic-monitoring-app-9119f.firebasestorage.app",
//   messagingSenderId: "307382625499",
//   appId: "1:307382625499:web:40ed644f8af537b28d98fe",
//   measurementId: "G-YSQM2WS7M9"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);


// (4
//     Deploy to Firebase Hosting
//     You can deploy now or later. To deploy now, open a terminal window, then navigate to or create a root directory for your web app.
    
//     Sign in to Google
//     firebase login
//     Initiate your project
//     Run this command from your app's root directory:
    
//     firebase init
//     When you're ready, deploy your web app
//     Put your static files (e.g. HTML, CSS, JS) in your app's deploy directory (the default is 'public'). Then, run this command from your app's root directory:
    
//     firebase deploy
//     After deploying, view your app at traffic-monitoring-app-9119f.web.app
    
//     Need help? Take a look at the Hosting docs
    
//     )