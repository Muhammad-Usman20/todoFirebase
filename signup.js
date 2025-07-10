// signup.js
import { auth, db } from './firebase.js';
import {
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {
  doc, setDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// Validate email
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

document.getElementById("signupBtn").addEventListener("click", async () => {
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!firstName || !lastName || !email || !password) {
    alert("All fields are required.");
    return;
  }

  if (!isValidEmail(email)) {
    alert("Invalid email format.");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const uid = userCredential.user.uid;

    // Save user profile to Firestore
    await setDoc(doc(db, "users", uid), {
      firstName,
      lastName,
      email
    });

    alert("Signup successful! Redirecting to login...");
    window.location.href = "index.html";
  } catch (error) {
    alert("Signup Error: " + error.message);
    console.error(error);
  }
});
