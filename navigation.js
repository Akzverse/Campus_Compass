/* TEMP STATIC DATA */
const campusData = {
  0: ["Entrance", "Reception", "Room 101"],
  1: ["Stairs", "Lab 201", "Lab 202"],
  2: ["Library", "Seminar Hall"],
  3: ["HOD Cabin", "Conference Room"],
};

/* ROUTE STEPS (MAP + AR SHARE THIS) */
let currentStep = 0;
let map;
let markers = [];

const routeSteps = [
  {
    name: "Entrance",
    position: { lat: 11.0283, lng: 77.027 },
    direction: "forward",
    text: "Go straight from Entrance",
  },
  {
    name: "Stairs",
    position: { lat: 11.02835, lng: 77.0271 },
    direction: "right",
    text: "Turn right towards stairs",
  },
  {
    name: "Destination",
    position: { lat: 11.0284, lng: 77.0272 },
    direction: "stop",
    text: "You have arrived",
  },
];

/* Populate room dropdown */
function populateRooms() {
  const floor = document.getElementById("floorSelect").value;
  const roomSelect = document.getElementById("roomSelect");
  roomSelect.innerHTML = "";

  campusData[floor].forEach((room) => {
    const opt = document.createElement("option");
    opt.value = room;
    opt.textContent = room;
    roomSelect.appendChild(opt);
  });
}

/* Navigate button */
function initiateNavigation() {
  currentStep = 0;

  document.getElementById("routeOutput").innerHTML = `
    <b>Route Steps</b><br>
    1. Entrance<br>
    2. Stairs<br>
    3. Destination<br><br>
    <button onclick="launchAR()">📱 Launch AR Navigation</button>
  `;

  initMap();
}

/* Google Maps with highlighted steps */
function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: routeSteps[0].position,
    zoom: 18,
  });

  // Route line
  new google.maps.Polyline({
    path: routeSteps.map((s) => s.position),
    strokeColor: "#0066ff",
    strokeOpacity: 1,
    strokeWeight: 4,
    map,
  });

  // Step markers
  markers = routeSteps.map((step, index) => {
    return new google.maps.Marker({
      position: step.position,
      map,
      label: index === currentStep ? "🔴" : "⚪",
    });
  });
}

/* Update map when step changes */
function updateMapStep() {
  markers.forEach((marker, i) => {
    marker.setLabel(i === currentStep ? "🔴" : "⚪");
  });

  map.panTo(routeSteps[currentStep].position);
}

/* 🔥 REAL AR NAVIGATION (SYNCED WITH MAP) */
function launchAR() {
  document.body.innerHTML = `
    <video id="camera" autoplay playsinline
      style="width:100vw;height:100vh;object-fit:cover;"></video>

    <div id="arrow" style="
      position:fixed;
      top:40%;
      width:100%;
      text-align:center;
      font-size:90px;
      color:red;">
    </div>

    <div id="text" style="
      position:fixed;
      bottom:20px;
      width:100%;
      text-align:center;
      font-size:20px;
      background:rgba(0,0,0,0.6);
      color:white;
      padding:10px;">
    </div>
  `;

  navigator.mediaDevices
    .getUserMedia({
      video: { facingMode: "environment" },
    })
    .then((stream) => {
      document.getElementById("camera").srcObject = stream;
    });

  const arrow = document.getElementById("arrow");
  const text = document.getElementById("text");

  function updateAR() {
    const step = routeSteps[currentStep];
    text.innerText = step.text;

    if (step.direction === "forward") arrow.innerText = "⬆️";
    else if (step.direction === "right") arrow.innerText = "➡️";
    else arrow.innerText = "✅";

    updateMapStep();
  }

  updateAR();

  // Auto step advance (demo)
  setInterval(() => {
    if (currentStep < routeSteps.length - 1) {
      currentStep++;
      updateAR();
    }
  }, 6000);
}

/* Expose */
window.populateRooms = populateRooms;
window.initiateNavigation = initiateNavigation;
window.launchAR = launchAR;

/* Initial load */
window.onload = populateRooms;
