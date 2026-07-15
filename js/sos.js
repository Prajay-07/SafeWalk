// ===============================
// SAFEWALK SOS CENTER
// ===============================

// Elements
const sosButton = document.getElementById("sosButton");
const locationStatus = document.getElementById("locationStatus");

const shareBtn = document.getElementById("shareBtn");
const copyBtn = document.getElementById("copyBtn");

const gpsStatus = document.getElementById("gpsStatus");
const trackingStatus = document.getElementById("trackingStatus");
const contactStatus = document.getElementById("contactStatus");


// Store location globally
let latitude = "";
let longitude = "";

let placeName = "";
let cityName = "";
let stateName = "";

let map;
let marker;
let pulseCircle;

let watchId = null;
// ===============================
// GET CURRENT LOCATION
// ===============================

sosButton.addEventListener("click", function () {

    if (watchId !== null) {

    navigator.geolocation.clearWatch(watchId);

}

    if (!navigator.geolocation) {

   gpsStatus.textContent = "Not Supported";
gpsStatus.className = "status-error";

trackingStatus.textContent = "Unavailable";
trackingStatus.className = "status-error";

contactStatus.textContent = "Waiting";
contactStatus.className = "status-warning";

    locationStatus.innerHTML = "❌ Geolocation is not supported.";

    return;
}

    locationStatus.innerHTML = "📍 Getting your location...";

    

// Start alarm
playSound("sosAlarm");

// Start vibration
triggerVibration([500,300,500,300,500,300]);

// Stop after 10 seconds
setTimeout(() => {

    stopSOSAlert();

},30000);
  watchId = navigator.geolocation.watchPosition(

       function(position){

    latitude = position.coords.latitude;
    longitude = position.coords.longitude;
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

// Update status cards even if address lookup fails
    gpsStatus.textContent = "Connected";
    gpsStatus.className = "status-success";

    trackingStatus.textContent = "Live";
    trackingStatus.className = "status-live";

    contactStatus.textContent = "3 Ready";
    contactStatus.className = "status-success";

        locationStatus.innerHTML = `

<div class="location-summary">

    <h3>📍 ${placeName}</h3>

<p>${cityName}, ${stateName}</p>
</div>

<div class="coordinate-box">

    <p>🌍 Latitude : ${latitude.toFixed(6)}</p>

    <p>🌍 Longitude : ${longitude.toFixed(6)}</p>

</div>

`;
saveSOSHistory();
    })

    .catch(() => {

        locationStatus.innerHTML = `

            <div class="gps-status">

                🟢 GPS Connected

            </div>

            <div class="location-row">

                <span class="location-label">

                    🌍 Latitude

                </span>

                <span class="location-value">

                    ${latitude.toFixed(6)}

                </span>

            </div>

            <div class="location-row">

                <span class="location-label">

                    🌍 Longitude

                </span>

                <span class="location-value">

                    ${longitude.toFixed(6)}

                </span>

            </div>

        `;
        saveSOSHistory();

    });

},
        function () {

gpsStatus.textContent = "Denied";
gpsStatus.className = "status-error";

trackingStatus.textContent = "Offline";
trackingStatus.className = "status-error";

contactStatus.textContent = "Unavailable";
contactStatus.className = "status-warning";

            locationStatus.innerHTML = `
                <span style="color:#FF4D6D;">
                    ❌ Location permission denied.
                </span>
            `;

        }

    );

});

// ===============================
// SAVE SOS HISTORY
// ===============================

function saveSOSHistory() {

    const alreadyLogged = sessionStorage.getItem("sosLogged");

    if (alreadyLogged) {

        sessionStorage.removeItem("sosLogged");

        return;

    }

    const trip = {

        destination: placeName || "Unknown Location",

        minutes: "-",

        status: "SOS",

        date: new Date().toLocaleString()

    };

    let trips = JSON.parse(localStorage.getItem("tripHistory")) || [];

    trips.unshift(trip);

    localStorage.setItem("tripHistory", JSON.stringify(trips));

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

        marker = L.circleMarker([latitude, longitude], {

            radius: 8,
            fillColor: "#2196F3",
            color: "#ffffff",
            weight: 3,
            fillOpacity: 1

        }).addTo(map);

        pulseCircle = L.circle([latitude, longitude], {

            radius: 20,
            color: "#2196F3",
            fillColor: "#2196F3",
            fillOpacity: 0.2,
            weight: 2

        }).addTo(map);

marker.bindPopup("📍 Your Current Location");

    } else {

        marker.setLatLng([latitude, longitude]);

        pulseCircle.setLatLng([latitude, longitude]);

        map.flyTo([latitude, longitude], map.getZoom(), {

            animate: true,
            duration: 1

        });

    }

}
// ===============================
// SHARE TO WHATSAPP
// ===============================

shareBtn.addEventListener("click", function () {

    if (latitude === "" || longitude === "") {

        alert("Please press the SOS button first to get your location.");

        return;

    }

    const message =

`🚨 SAFEWALK EMERGENCY ALERT 🚨

I need immediate HELP !

📍 Current Location
${placeName}
${cityName}, ${stateName}

🌍 Latitude
${latitude.toFixed(6)}

🌍 Longitude
${longitude.toFixed(6)}

🗺️ Live Map
https://www.google.com/maps?q=${latitude},${longitude}

⚠️ Please reach me immediately.

Sent via SafeWalk`;

    const whatsappURL =
        `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});

// ===============================
// COPY EMERGENCY MESSAGE
// ===============================

copyBtn.addEventListener("click", function () {

    if (latitude === "" || longitude === "") {

alert("Please press the SOS button first to get your location.");
        return;

    }

   const message =

`🚨 SAFEWALK EMERGENCY ALERT 🚨

I need immediate HELP !

📍 Current Location
${placeName}
${cityName}, ${stateName}

🌍 Latitude
${latitude.toFixed(6)}

🌍 Longitude
${longitude.toFixed(6)}

🗺️ Live Map
https://www.google.com/maps?q=${latitude},${longitude}

⚠️ Please reach me immediately.

Sent via SafeWalk`;

    navigator.clipboard.writeText(message)
        .then(function () {

            showToast("Emergency message copied.");

        })
        .catch(function () {

           showToast("Unable to copy the message.");
        });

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



// ===============================
// LOAD TRUSTED CONTACTS
// ===============================

function loadTrustedContacts(){

    const container = document.getElementById("trustedContacts");

  const contacts =
JSON.parse(localStorage.getItem("contacts")) || [];

if (contacts.length === 0) {

container.innerHTML = `

<div class="contact-card empty-card">

    <div class="contact-info empty-contact">

        <h3>No Trusted Contacts</h3>

        <div class="contact-divider"></div>

        <p>Add contacts from the Contacts page.</p>

    </div>

</div>
`;
    contactStatus.textContent = "0 Ready";
    contactStatus.className = "status-warning";

    return;
}

    container.innerHTML = "";

    contacts.forEach(contact=>{

        container.innerHTML += `

       <div class="contact-card">

    <div class="contact-info">

        <h3>${contact.name}</h3>

        <div class="contact-divider"></div>

        <p>${contact.phone}</p>

    </div>

  <a href="tel:${contact.phone}" class="call-btn">

    <i class="fa-solid fa-phone"></i>

    Call

</a>

</div>

        `;

    });

}

loadTrustedContacts();


// ===============================
// TOAST NOTIFICATION
// ===============================

const toast = document.getElementById("toast");

const toastMessage = document.getElementById("toastMessage");

function showToast(message){

    toastMessage.textContent = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}

// ===============================
// SAFE MODAL
// ===============================

const safeBtn = document.getElementById("safeBtn");

const safeModal = document.getElementById("safeModal");

const cancelSafe = document.getElementById("cancelSafe");

const confirmSafe = document.getElementById("confirmSafe");

safeBtn.addEventListener("click", () => {

    safeModal.classList.add("show");

});

cancelSafe.addEventListener("click", () => {

    safeModal.classList.remove("show");

});

confirmSafe.addEventListener("click", () => {

    stopSOSAlert();

    safeModal.classList.remove("show");

    // Stop live GPS tracking
    if (watchId !== null) {

        navigator.geolocation.clearWatch(watchId);

        watchId = null;

    }

    // Reset status cards
    gpsStatus.textContent = "Waiting";
    gpsStatus.className = "status-warning";

    trackingStatus.textContent = "Inactive";
    trackingStatus.className = "status-warning";

    // Optional: clear location data
    latitude = "";
    longitude = "";
    placeName = "";
    cityName = "";
    stateName = "";

    showToast("Emergency session ended.");

});

// ===============================
// AUTO START SOS FROM TRIP TRACKER
// ===============================

window.addEventListener("load", () => {

    if (localStorage.getItem("autoSOS") === "true") {

        localStorage.removeItem("autoSOS");

        setTimeout(() => {

            sosButton.click();

        }, 500);

    }

});


// ===============================
// STOP SOS ALERT
// ===============================

function stopSOSAlert(){

    const alarm = document.getElementById("sosAlarm");

    alarm.pause();

    alarm.currentTime = 0;

    if(navigator.vibrate){

        navigator.vibrate(0);

    }

}