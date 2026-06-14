import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from 
"https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const message = document.getElementById("message");

loginBtn.addEventListener("click", loginUser);

function loginUser() {

  const email = emailInput.value;
  const password = passwordInput.value;

  if (!email || !password) {
    message.innerHTML = `<div class="alert warning">Enter email & password</div>`;
    return;
  }

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      window.location.href = "index.html";
    })
    .catch(() => {
      message.innerHTML = `<div class="alert danger">Invalid Login</div>`;
    });
}