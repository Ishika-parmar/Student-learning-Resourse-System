import { initializeApp } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

//  PUT YOUR FIREBASE CONFIG HERE
const firebaseConfig = {
   apiKey: "AIzaSyAxZBYQd9X2s_bdttAgn4Bn8tFfNSi4PPY",
   authDomain: "notes-by-ishika.firebaseapp.com",
   projectId: "notes-by-ishika",
   storageBucket: "notes-by-ishika.firebasestorage.app",
   messagingSenderId: "769311075872",
   appId: "1:769311075872:web:0e312fefd9d610f056d645"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

//  SIGNUP
document.getElementById("signup").onclick = () => {
    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;

    createUserWithEmailAndPassword(auth, email, pass)
    .then(() => show("Signup successful! Now login 🙂"))
    .catch(e => show(e.message));
};

//  LOGIN
document.getElementById("login").onclick = () => {
    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, pass)
    .then(() => {
        show("Login success!");
        window.location = "home.html";
    })
    .catch(e => show(e.message));
};

//  FORGOT PASSWORD
const forgotPasswordBtn = document.getElementById("forgotPassword");
const emailInput = document.getElementById("email");
const msg = document.getElementById("msg");

forgotPasswordBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();

    if (!email) {
        msg.textContent = "Please enter your email to reset password.";
        msg.style.color = "red";
        return;
    }

    sendPasswordResetEmail(auth, email)
    .then(() => {
        msg.textContent = "Password reset email sent! Check your inbox.";
        msg.style.color = "green";
    })
    .catch((error) => {
        msg.textContent = error.message;
        msg.style.color = "red";
    });
});

//  Helper function to show messages
function show(text) {
    msg.innerText = text;
    msg.style.color = "green";
}