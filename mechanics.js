// Dummy data for mechanics
const mechanics = [
  { name: "Rahul's Auto Care", location: "Mumbai", services: "Engine Repair, Oil Change", rating: 4.7 },
  { name: "SpeedFix Garage", location: "Delhi", services: "Brake Service, Tire Replacement", rating: 4.3 },
  { name: "Elite Motors", location: "Bangalore", services: "Diagnostics, AC Repair", rating: 4.8 },
  { name: "QuickServe Mechanics", location: "Pune", services: "General Service, Battery Replacement", rating: 4.5 },
  { name: "Metro Auto Garage", location: "Chennai", services: "Suspension, Electrical Work", rating: 4.2 }
];

// Function to render mechanics
function renderMechanics(list) {
  const container = document.getElementById("mechanicList");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>No mechanics found.</p>";
    return;
  }

  list.forEach(mechanic => {
    const card = document.createElement("div");
    card.className = "mechanic-card";
    card.innerHTML = `
      <h3>${mechanic.name}</h3>
      <p><strong>Location:</strong> ${mechanic.location}</p>
      <p><strong>Services:</strong> ${mechanic.services}</p>
      <p class="rating">⭐ ${mechanic.rating}</p>
    `;
    container.appendChild(card);
  });
}

// Search filter
function filterMechanics() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  if (query.trim() === "") {
    renderMechanics(mechanics); // Reset to show all mechanics if input is empty
    return;
  }

  const filtered = mechanics.filter(m =>
    m.name.toLowerCase().includes(query) ||
    m.location.toLowerCase().includes(query) ||
    m.services.toLowerCase().includes(query)
  );
  renderMechanics(filtered);
}

// Initialize
// Initialize
window.onload = () => {
  renderMechanics(mechanics); // Show all mechanics by default
  const searchBox = document.getElementById("searchBox");
  const clearBtn = document.getElementById("clearBtn");

  searchBox.addEventListener("input", filterMechanics);

  clearBtn.addEventListener("click", () => {
    searchBox.value = "";
    renderMechanics(mechanics); // Reset to all
  });
};
