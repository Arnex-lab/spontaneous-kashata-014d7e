// firebase-config.js
const firebaseConfig = {
  apiKey: "AIzaSyB1VMe8F8OYcnkmJVTihQk9dcRQs15e_FY",
  authDomain: "my-website-fac83.firebaseapp.com",
  projectId: "my-website-fac83",
  storageBucket: "my-website-fac83.firebasestorage.app",
  messagingSenderId: "431782639500",
  appId: "1:431782639500:web:84b76938ea12b67df588a9",
  measurementId: "G-XVHD3963S7"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const database = firebase.database();