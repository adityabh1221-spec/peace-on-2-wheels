// ---------- 1. GET ELEMENTS FROM THE PAGE ----------
const rideKm = document.getElementById("rideKm");
const addRideBtn = document.getElementById("addRideBtn");
const rideError = document.getElementById("rideError");
const totalKmEl = document.getElementById("totalKm");
const rideCountEl = document.getElementById("rideCount");

// ---------- 2. DATA (loaded from the browser's saved storage) ----------
let totalKm = 0;
let rideCount = 0;

// try/catch stops the site from breaking if storage is blocked.
try {
  totalKm = Number(localStorage.getItem("totalKm")) || 0;
  rideCount = Number(localStorage.getItem("rideCount")) || 0;
} catch (error) {
  console.log("Could not read saved data");
}

function saveData() {
  try {
    localStorage.setItem("totalKm", totalKm);
    localStorage.setItem("rideCount", rideCount);
  } catch (error) {
    console.log("Could not save data");
  }
}

// ---------- 3. SHOW THE NUMBERS ON THE PAGE ----------
function render() {
  totalKmEl.textContent = totalKm.toFixed(1);
  rideCountEl.textContent = rideCount;
}

// ---------- 4. ADD A RIDE ----------
addRideBtn.addEventListener("click", function () {
  const km = Number(rideKm.value);

  if (!km || km <= 0) {
    rideError.textContent = "Please enter a distance greater than 0.";
    return;
  }

  rideError.textContent = "";
  totalKm = totalKm + km;
  rideCount = rideCount + 1;
  rideKm.value = "";
  saveData();
  render();
});

// ---------- 5. MILEAGE CALCULATOR ----------
document.getElementById("calcBtn").addEventListener("click", function () {
  const km = Number(document.getElementById("calcKm").value);
  const fuel = Number(document.getElementById("calcFuel").value);
  const result = document.getElementById("calcResult");

  if (!km || !fuel || km <= 0 || fuel <= 0) {
    result.textContent = "Enter distance and fuel, both greater than 0.";
    return;
  }

  result.textContent = "Your mileage: " + (km / fuel).toFixed(2) + " km/l";
});

// Run once when the page opens
render();