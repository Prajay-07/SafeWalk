


// ===============================
// SAFEWALK TRIP TRACKER
// ===============================

const destinationInput = document.getElementById("destination");

const minutesInput = document.getElementById("minutes");

const startBtn = document.getElementById("startTrip");

const destinationText = document.getElementById("tripDestination");

const countdown = document.getElementById("countdown");

const historyList = document.getElementById("historyList");

const sosBtn = document.getElementById("sosBtn");

const warningPopup = document.getElementById("warningPopup");
const warningCountdown = document.getElementById("warningCountdown");
const safeNowBtn = document.getElementById("safeNowBtn");

const sendSOSBtn = document.getElementById("sendSOSBtn");

const progressFill = document.getElementById("progressFill");

const progressPercent = document.getElementById("progressPercent");

const currentLocation = document.getElementById("currentLocation");

const journeyPopup = document.getElementById("journeyPopup");

const journeyCountdown = document.getElementById("journeyCountdown");

const journeySafeBtn = document.getElementById("journeySafeBtn");

const extendTripBtn = document.getElementById("extendTripBtn");

let journeyTimer;

let originalSeconds = 0;

let timer;

let totalSeconds = 0;

let warningTimer;
let safePressed = false;

let watchId;

let totalTripMinutes = 0;

let destinationLat = null;
let destinationLon = null;
let map;
let marker;
let pulseCircle;
let destinationMarker;
let routeLine;

// ===============================
// START TRIP
// ===============================



startBtn.addEventListener("click", async function(){

    const destination = destinationInput.value.trim();

    const minutes = parseInt(minutesInput.value);

    console.log(destination);
console.log(minutes);

if(destination === "" || isNaN(minutes) || minutes <= 0){

    showToast("⚠️ Please enter a valid destination and travel time.");

    return;

}

const found = await getDestinationCoordinates(destination);

if(!found){

    return;

}

    

    destinationText.innerHTML="Destination : "+destination; 

totalSeconds = minutes * 60;

totalTripMinutes = minutes;

originalSeconds = totalSeconds;

progressFill.style.width = "0%";
progressPercent.innerHTML = "0%";

safePressed = false;

warningPopup.style.display = "none";

clearInterval(timer);

updateTimer();

timer = setInterval(updateTimer,1000);

startLiveLocation();


});


// ===============================
// TIMER
// ===============================

function updateTimer(){

    const mins=Math.floor(totalSeconds/60);

    const secs=totalSeconds%60;

    countdown.innerHTML=

        String(mins).padStart(2,'0')

        +":"

        +

        String(secs).padStart(2,'0');

        const progress = ((originalSeconds - totalSeconds) / originalSeconds) * 100;

progressFill.style.width = progress + "%";

progressPercent.innerHTML = Math.floor(progress) + "%";

   if (totalSeconds <= 0) {

    console.log("Popup should appear now");
    
    clearInterval(timer);

 // Make the progress bar complete
    progressFill.style.width = "100%";
    progressPercent.innerHTML = "100%";

    countdown.innerHTML = "00:00";



journeyPopup.style.display = "flex";

let seconds = 30;

journeyCountdown.innerHTML = seconds;

journeyTimer = setInterval(function () {

    seconds--;

    journeyCountdown.innerHTML = seconds;

    if (seconds <= 0) {

        clearInterval(journeyTimer);

        journeyPopup.style.display = "none";

        startEmergencyCountdown();

    }

},1000);

return;

}
    totalSeconds--;

}

// ===============================
// EMERGENCY COUNTDOWN
// ===============================

function startEmergencyCountdown() {

    warningPopup.style.display = "flex";

    let seconds = 5;

    warningCountdown.innerHTML = seconds;

    warningTimer = setInterval(function () {

        seconds--;

        warningCountdown.innerHTML = seconds;

        if (seconds <= 0) {

            clearInterval(warningTimer);

            if (!safePressed) {

                stopLiveLocation();

                window.location.href = "sos.html";

            }

        }

    },1000);

}

// ===============================
// SAVE SAFE TRIP
// ===============================

function saveSafeTrip(status = "Safe") {

    const trip = {

        destination: destinationInput.value,

minutes: totalTripMinutes,

        status: status,

        date: new Date().toLocaleString()

    };

    let trips = JSON.parse(localStorage.getItem("tripHistory")) || [];

    trips.unshift(trip);

    localStorage.setItem("tripHistory", JSON.stringify(trips));

    loadHistory();

    showToast("✅ Trip Saved Successfully!");

}


// ===============================
// POPUP I'M SAFE BUTTON
// ===============================

safeNowBtn.addEventListener("click", function () {

    safePressed = true;

    clearInterval(timer);

    stopLiveLocation();

    clearInterval(warningTimer);

    warningPopup.style.display = "none";

    journeyPopup.style.display = "none";

clearInterval(journeyTimer);

clearInterval(warningTimer);

    countdown.innerHTML = "✅";

    destinationText.innerHTML = "You reached safely.";

    progressFill.style.width = "100%";
progressPercent.innerHTML = "100%";

saveSafeTrip("SOS Cancelled");

});


// ===============================
// JOURNEY POPUP - I'M SAFE
// ===============================

journeySafeBtn.addEventListener("click", function () {

    safePressed = true;

    clearInterval(timer);

    clearInterval(journeyTimer);

    stopLiveLocation();

    journeyPopup.style.display = "none";

    countdown.innerHTML = "✅";

    destinationText.innerHTML = "You reached safely.";

    progressFill.style.width = "100%";

    progressPercent.innerHTML = "100%";

   saveSafeTrip("Safe");

});
// ===============================
// LIVE LOCATION
// ===============================

function startLiveLocation() {

      stopLiveLocation();

      currentLocation.innerHTML = `

    <p class="location-name">
        📡 Detecting your location...
    </p>

    <p class="location-address">
        Please wait while GPS finds your location.
    </p>

    <span class="live-status">
        🟢 Starting...
    </span>

`;

    if (!navigator.geolocation) {

        currentLocation.innerHTML = "GPS not supported.";

        return;

    }

    watchId = navigator.geolocation.watchPosition(

        function(position){

            const latitude = position.coords.latitude.toFixed(6);

            const longitude = position.coords.longitude.toFixed(6);

            initializeMap(
    position.coords.latitude,
    position.coords.longitude
);

         fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)
.then(response => response.json())
.then(data => {

    const place =
        data.address.suburb ||
        data.address.neighbourhood ||
        data.address.village ||
        data.address.town ||
        data.address.city ||
        "Unknown Location";

    const area =
        data.address.city_district ||
        data.address.suburb ||
        "";

    const city =
        data.address.city ||
        data.address.town ||
        data.address.state_district ||
        "";

    const state =
        data.address.state || "";

    currentLocation.innerHTML = `

    <p class="location-name">
        📌 ${place}
    </p>

    <p class="location-address">
        ${area}<br>
        ${city}, ${state}
    </p>

    <p class="location-coordinates">
        🌍 Latitude : ${latitude}
    </p>

    <p class="location-coordinates">
        🌍 Longitude : ${longitude}
    </p>

    <span class="live-status">
        🟢 Live
    </span>

`;

})
.catch(() => {

    currentLocation.innerHTML = `
        🌍 Latitude : ${latitude}<br>
        🌍 Longitude : ${longitude}<br>
        🟢 Live
    `;

});
        },

       function(error){

    if(error.code === error.PERMISSION_DENIED){

        currentLocation.innerHTML = `

            <p class="location-name">
                ❌ Location Permission Denied
            </p>

            <p class="location-address">
                Please allow location access.
            </p>

        `;

    }

},

        {

            enableHighAccuracy: true,

            maximumAge: 0,

            timeout: 5000

        }

    );

}

function stopLiveLocation() {

    if (watchId !== undefined && watchId !== null) {

        navigator.geolocation.clearWatch(watchId);

        watchId = null;

    }

}

// ===============================
// INITIALIZE LIVE MAP
// ===============================

function initializeMap(latitude, longitude) {

    const placeholder = document.getElementById("mapPlaceholder");

if (placeholder) {

    placeholder.style.display = "none";

}

    if (!map) {

        map = L.map("map").setView([latitude, longitude], 16);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {

            attribution: "&copy; OpenStreetMap contributors"

        }).addTo(map);

// Blue Dot
marker = L.circleMarker([latitude, longitude], {

    radius: 8,

    fillColor: "#2196F3",

    color: "#ffffff",

    weight: 3,

    fillOpacity: 1

}).addTo(map);

// Blue Pulse Ring
pulseCircle = L.circle([latitude, longitude], {

    radius: 20,

    color: "#2196F3",

    fillColor: "#2196F3",

    fillOpacity: 0.20,

    weight: 2

}).addTo(map);

marker.bindPopup("📍 You are here").openPopup();
showDestinationMarker();

drawRoute(latitude,longitude);

if(destinationLat && destinationLon){

    showDestinationMarker();

}

    } else {

    marker.setLatLng([latitude, longitude]);

    pulseCircle.setLatLng([latitude, longitude]);
    showDestinationMarker();

drawRoute(latitude,longitude);


    

}

}


// ===============================
// SHOW DESTINATION MARKER
// ===============================


   function showDestinationMarker() {

    console.log("Showing destination marker...");
    console.log(destinationLat, destinationLon);

    if (!map) {
        console.log("Map not ready");
        return;
    }

    if (destinationMarker) {
        map.removeLayer(destinationMarker);
    }

    destinationMarker = L.marker([destinationLat, destinationLon])
        .addTo(map)
        .bindPopup("📍 Destination");

    console.log("Marker added!");

function showDestinationMarker(){

    if(!map) return;

    if(destinationMarker){

        map.removeLayer(destinationMarker);

    }

    destinationMarker = L.marker([destinationLat, destinationLon])
        .addTo(map)
        .bindPopup("📍 Destination");

}}
// ===============================
// DRAW ROUTE
// ===============================

async function drawRoute(currentLat,currentLon){

    if(!destinationLat || !destinationLon) return;

    try{

        const response = await fetch(

`https://router.project-osrm.org/route/v1/driving/${currentLon},${currentLat};${destinationLon},${destinationLat}?overview=full&geometries=geojson`

        );

        const data = await response.json();

        const coordinates = data.routes[0].geometry.coordinates;

        const route = coordinates.map(function(point){

            return [point[1],point[0]];

        });

        if(routeLine){

            map.removeLayer(routeLine);

        }

        routeLine = L.polyline(route,{

            color:"#2563EB",
            weight:6

        }).addTo(map);

        const group = L.featureGroup([

            marker,

            destinationMarker,

            routeLine

        ]);

        map.fitBounds(group.getBounds(),{

            padding:[60,60]

        });

    }

    catch(error){

        console.log(error);

    }

}


// ===============================
// LOAD HISTORY
// ===============================

function loadHistory(){

    const trips=JSON.parse(localStorage.getItem("tripHistory")) || [];

    if(trips.length===0){

        historyList.innerHTML="<p class='empty-history'>No trips yet.</p>";

        return;

    }

    historyList.innerHTML="";

    trips.forEach(function(trip){

        historyList.innerHTML+=`

        <div class="history-item">

            <h3>📍 ${trip.destination}</h3>

            <p>🕒 ${trip.minutes} Minutes</p>

            <p>✅ ${trip.status}</p>

            <small>${trip.date}</small>

        </div>

        `;

    });

}

// Load when page opens
loadHistory();



// ===============================
// SOS BUTTON
// ===============================

sosBtn.addEventListener("click", function () {

    clearInterval(timer);

    stopLiveLocation();

    localStorage.setItem("autoSOS", "true");

    window.location.href = "sos.html";

});

// ===============================
// SEND SOS NOW (Warning Overlay)
// ===============================

sendSOSBtn.addEventListener("click", function () {

    clearInterval(timer);

    stopLiveLocation();

    clearInterval(warningTimer);

    localStorage.setItem("autoSOS", "true");

    showToast("🚨 Emergency SOS Activated");

    setTimeout(function () {

        window.location.href = "sos.html";

    }, 800);

});

// ===============================
// EXTEND TRIP (+10 MINUTES)
// ===============================

extendTripBtn.addEventListener("click", function () {

    console.log("Extend Trip Clicked");

    clearInterval(journeyTimer);

    journeyPopup.style.display = "none";
totalSeconds = 10 * 60;

    totalTripMinutes += 10;

console.log(totalSeconds);

    originalSeconds = totalSeconds;

    progressFill.style.width = "0%";
    progressPercent.innerHTML = "0%";

    updateTimer();

    timer = setInterval(updateTimer, 1000);

    showToast("⏱ Trip Extended by 10 Minutes");

});

// ===============================
// BLUE PULSE ANIMATION
// ===============================

let pulseRadius = 20;
let growing = true;

setInterval(() => {

    if (!pulseCircle) return;

    if (growing) {

        pulseRadius += 2;

        if (pulseRadius >= 60) {

            growing = false;

        }

    } else {

        pulseRadius -= 2;

        if (pulseRadius <= 20) {

            growing = true;

        }

    }

    pulseCircle.setRadius(pulseRadius);

}, 80);

async function getDestinationCoordinates(placeName){

    try{

        const apiKey = "f79b72318f60458e89add2391729762f";

        const response = await fetch(
            `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(placeName)}&limit=1&apiKey=${apiKey}`
        );

        const data = await response.json();

        if(!data.features || data.features.length === 0){

            showToast("❌ Destination not found.");

            return false;

        }

        destinationLat = data.features[0].geometry.coordinates[1];
        destinationLon = data.features[0].geometry.coordinates[0];

        console.log(destinationLat);
        console.log(destinationLon);

        return true;

    }

    catch(error){

        console.error(error);

        showToast("Unable to find destination.");

        return false;

    }

}