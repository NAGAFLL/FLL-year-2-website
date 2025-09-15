// form-handler.js

// Firebase configuration — replace with your actual config
const firebaseConfig = {
  apiKey: "AIzaSyCUmXhYb24e3oTpadU9aR8wuBw6pNvlA0E",
  authDomain: "self-healing-concrete-bb9ad.firebaseapp.com",
  databaseURL: "https://self-healing-concrete-bb9ad-default-rtdb.firebaseio.com",
  projectId: "self-healing-concrete-bb9ad",
  storageBucket: "self-healing-concrete-bb9ad.appspot.com",
  messagingSenderId: "888868871930",
  appId: "1:888868871930:web:18441a7375df4871f33343"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Reference to the "contacts" node in Realtime Database
const contactDB = firebase.database().ref("contacts");

// Load existing messages (optional)
contactDB.on("value", (snapshot) => {
  const data = snapshot.val();
  console.log("Stored messages:", data);
});

// Handle form submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Push data to Firebase
    contactDB.push({
      name,
      email,
      message,
      timestamp: new Date().toISOString()
    });

    // Reset form and show confirmation
    form.reset();
    status.style.display = "block";
    setTimeout(() => {
      status.style.display = "none";
    }, 3000);
  });
});
