// register-firebase.js
import { createUserWithEmailAndPassword, updateProfile } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

const form = document.getElementById("register-form");
const errorDiv = document.getElementById("firebase-error");
const successDiv = document.getElementById("success-message");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  errorDiv.style.display = "none";
  successDiv.style.display = "none";

  const fullName = document.getElementById("fullName").value.trim();
  const phoneNumber = document.getElementById("phoneNumber").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const terms = document.getElementById("terms").checked;

  if (!terms) {
    errorDiv.style.display = "block";
    errorDiv.querySelector("span").textContent = "You must agree to the terms.";
    return;
  }

  try {
    // 1️⃣ Create Auth user
    const userCredential = await createUserWithEmailAndPassword(window.auth, email, password);
    const user = userCredential.user;

    // 2️⃣ Update display name
    await updateProfile(user, { displayName: fullName });

    // 3️⃣ Save user to Firestore
    const userDocRef = doc(window.db, `artifacts/investmentApp/users/${user.uid}/profile/main`);
    await setDoc(userDocRef, {
      userId: user.uid,
      fullName,
      phoneNumber,
      email,
      createdAt: new Date().toISOString()
    });

    // ✅ Show success
    successDiv.style.display = "block";
    successDiv.querySelector("span").textContent = "Registration successful! Redirecting...";
    setTimeout(() => (window.location.href = "dashboard.html"), 2000);

  } catch (error) {
    console.error("Firebase error:", error);
    errorDiv.style.display = "block";
    errorDiv.querySelector("span").textContent = error.message;
  }
});
