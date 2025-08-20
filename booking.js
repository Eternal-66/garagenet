document.getElementById("bookingForm").addEventListener("submit", function(e) {
e.preventDefault();


const name = document.getElementById("name").value.trim();
const contact = document.getElementById("contact").value.trim();
const vehicle = document.getElementById("vehicle").value.trim();
const service = document.getElementById("service").value;
const date = document.getElementById("date").value;
const time = document.getElementById("time").value;


if (!name || !contact || !vehicle || !service || !date || !time) {
alert("⚠️ Please fill in all required fields.");
return;
}


document.getElementById("bookingForm").classList.add("hidden");
document.getElementById("confirmation").classList.remove("hidden");
});