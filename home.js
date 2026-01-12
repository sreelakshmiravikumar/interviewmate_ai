
  const heroSection = document.getElementById("hero-section");

  const images = [
  "images/Gemini_Generated_Image_68tj0568tj0568tj.png",
  "images/Gemini_Generated_Image_awesi6awesi6awes.png",
  "images/Gemini_Generated_Image_fdq6pyfdq6pyfdq6.png",
  "images/Gemini_Generated_Image_hnt2wwhnt2wwhnt2.png"
];


  function changeHeroImage() {
    const randomIndex = Math.floor(Math.random() * images.length);
    heroSection.style.backgroundImage =`url('${images[randomIndex]}')`;
  }

  changeHeroImage(); // Run when page load


function loadQuote() {
  const url = "https://zenquotes.io/api/random";
  const proxy = "https://api.allorigins.win/get?url=" + encodeURIComponent(url + "?t=" + new Date().getTime());

  fetch(proxy)
    .then(response => response.json())
    .then(data => {
      const quoteData = JSON.parse(data.contents);
      document.getElementById("quoteText").textContent = `"${quoteData[0].q}"`;
      document.getElementById("quoteAuthor").textContent = `– ${quoteData[0].a}`;
    })
    .catch(error => {
      console.error("Error fetching quote:", error);
      document.getElementById("quoteText").textContent = "Could not load quote today.";
      document.getElementById("quoteAuthor").textContent = "";
    });
}

document.addEventListener("DOMContentLoaded", loadQuote);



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

//dropdown
document.addEventListener("DOMContentLoaded", function () {
  const profileBtn = document.getElementById("profileBtn");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const loginLink = document.getElementById("loginLink");
  const signupLink = document.getElementById("signupLink");
  const profileLink = document.getElementById("profileLink");
  const logoutLink = document.getElementById("logoutLink");

  // Toggle dropdown on click
  profileBtn.addEventListener("click", () => {
    dropdownMenu.classList.toggle("show");
  });

  // Close dropdown if clicked outside
  window.addEventListener("click", function (e) {
    if (!profileBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
      dropdownMenu.classList.remove("show");
    }
  });

  // Check if user is logged in
  const storedEmail = localStorage.getItem("userEmail");
  if (storedEmail) {
    loginLink.style.display = "none";
    signupLink.style.display = "none";
    profileLink.style.display = "block";
    logoutLink.style.display = "block";
  }

  // Logout functionality
  logoutLink.addEventListener("click", function () {
    localStorage.clear();
    alert("You have logged out!");
    window.location.reload();
  });
});
