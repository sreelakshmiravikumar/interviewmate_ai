  //dark mode
  document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.getElementById("theme-toggle");

  toggleButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    // Save theme choice in localStorage
    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme && savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }
});

const API_URL = "http://localhost:5000/api/auth";

//login form
  document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      const storedEmail = localStorage.getItem("userEmail");
      const storedPassword = localStorage.getItem("userPassword");
      
      const res = await fetch ("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

        const data = await res.json();
    
      if (email === storedEmail && password === storedPassword) {
        alert("✅ Login successful! Welcome back " + localStorage.getItem("userName"));
        window.location.href = "index.html"; // redirect to homepage
      } else {
        alert("❌ Invalid email or password. Please try again.");
      }
    });
  }
});
