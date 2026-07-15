// ======================================
// SAFEWALK LIVE LOCATION
// ======================================

// Elements
const gpsStatus = document.getElementById("gpsStatus");
const accuracyStatus = document.getElementById("accuracyStatus");
const timeStatus = document.getElementById("timeStatus");

const latitudeText = document.getElementById("latitude");
const longitudeText = document.getElementById("longitude");

const addressInfo = document.getElementById("addressInfo");

const copyBtn = document.getElementById("copyBtn");
const shareBtn = document.getElementById("shareBtn");
const refreshBtn = document.getElementById("refreshBtn");

// Variables
let latitude = "";
let longitude = "";

let placeName = "";
let cityName = "";
let stateName = "";

let map;
let marker;
let watchId;

function getCurrentLocation() {

    if (!navigator.geolocation) {

        gpsStatus.textContent = "Not Supported";
        return;

    }

    gpsStatus.textContent = "Getting GPS...";

    if (watchId) {

    navigator.geolocation.clearWatch(watchId);

}

watchId = navigator.geolocation.watchPosition(

    locationSuccess,

    locationError,

    {

        enableHighAccuracy: true,

        maximumAge: 0,

        timeout: 10000

    }

);

}

getCurrentLocation();

// ======================================
// COPY COORDINATES
// ======================================

copyBtn.addEventListener("click", () => {

    if (latitude === "" || longitude === "") {

        showToast("Location not available.");

        return;

    }

    const coordinates =
`Latitude: ${latitude.toFixed(6)}
Longitude: ${longitude.toFixed(6)}`;

    navigator.clipboard.writeText(coordinates);

   showToast("Coordinates copied successfully.");

});

// ======================================
// SHARE LOCATION
// ======================================

shareBtn.addEventListener("click", () => {

    if (latitude === "" || longitude === "") {

        alert("Location not available.");

        return;

    }

    const message =
`📍 My Current Location

${placeName}
${cityName}, ${stateName}

https://www.google.com/maps?q=${latitude},${longitude}`;

    window.open(

        `https://wa.me/?text=${encodeURIComponent(message)}`,

        "_blank"

    );

});

// ======================================
// REFRESH LOCATION
// ======================================

refreshBtn.addEventListener("click", () => {

    gpsStatus.textContent = "Refreshing...";

    getCurrentLocation();

});

function locationSuccess(position) {

    latitude = position.coords.latitude;
    longitude = position.coords.longitude;

    // GPS Status
    gpsStatus.textContent = "Connected";

    // Accuracy
    accuracyStatus.textContent =
        Math.round(position.coords.accuracy) + " m";

    // Time
    timeStatus.textContent =
        new Date().toLocaleTimeString();

    // Coordinates
    latitudeText.textContent =
        latitude.toFixed(6);

    longitudeText.textContent =
        longitude.toFixed(6);

        initializeMap(latitude, longitude);


        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)

.then(response => response.json())

.then(data => {

    placeName =
        data.address.suburb ||
        data.address.neighbourhood ||
        data.address.village ||
        data.address.town ||
        data.address.city ||
        "Unknown Location";

    cityName =
        data.address.city ||
        data.address.town ||
        data.address.state_district ||
        "";

    stateName =
        data.address.state ||
        "";

    addressInfo.innerHTML = `

        <h3>📍 ${placeName}</h3>

        <p>${cityName}</p>

        <p>${stateName}</p>

    `;

})

.catch(() => {

    addressInfo.innerHTML = `

        <h3>📍 Current Location</h3>

        <p>Unable to fetch address.</p>

    `;

});

}


function locationError() {

    gpsStatus.textContent = "Denied";

    accuracyStatus.textContent = "--";

    timeStatus.textContent = "--";

    addressInfo.innerHTML = `
        <span style="color:#FF4D6D;">
            ❌ Unable to access your location.
        </span>
    `;

}


// ======================================
// INITIALIZE MAP
// ======================================

function initializeMap(latitude, longitude) {

    const placeholder = document.getElementById("mapPlaceholder");

    if (placeholder) {

        placeholder.style.display = "none";

    }

    if (!map) {

        map = L.map("map").setView([latitude, longitude], 16);

        L.tileLayer(
            "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                attribution: "&copy; OpenStreetMap contributors"
            }
        ).addTo(map);

        marker = L.marker([latitude, longitude]).addTo(map);

        marker.bindPopup("📍 You are here").openPopup();

    } else {

        marker.setLatLng([latitude, longitude]);

        map.flyTo([latitude, longitude], 16);

    }

}


