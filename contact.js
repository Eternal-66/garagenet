document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // simple simulation
  document.getElementById("contactForm").style.display = "none";
  document.getElementById("confirmation").classList.remove("hidden");
});
