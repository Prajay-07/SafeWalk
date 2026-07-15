// ======================================
// SAFEWALK SETTINGS
// ======================================

const settings = [

{
    title:"General",
    items:[

        {
            icon:"fa-volume-high",
            name:"Sound Alerts",
            description:"Enable or disable alert sounds.",
            type:"toggle",
            key:"sound"
        },

        {
            icon:"fa-mobile-screen",
            name:"Vibration Alerts",
            description:"Enable or disable vibration.",
            type:"toggle",
            key:"vibration"
        }

    ]
},

{
    title:"Emergency",
    items:[

        {
            icon:"fa-user-group",
            name:"Manage Trusted Contacts",
            description:"Open your contacts page.",
            type:"link",
            url:"contacts.html"
        },

        {
            icon:"fa-paper-plane",
            name:"Test SOS Message",
            description:"Preview your SOS message.",
            type:"action",
            action:"testSOS"
        }

    ]
},

{
    title:"Data",
    items:[

        {
            icon:"fa-trash",
            name:"Clear Trip History",
            description:"Delete all saved trips.",
            type:"action",
            action:"clearTrips"
        },

        {
            icon:"fa-address-book",
            name:"Clear Trusted Contacts",
            description:"Delete all saved contacts.",
            type:"action",
            action:"clearContacts"
        }

    ]
},

{
    title:"About",
    items:[

        {
            icon:"fa-shield-halved",
            name:"Privacy Notice",
            description:"How SafeWalk stores your data.",
            type:"action",
            action:"privacy"
        }

    ]
}

];

const container = document.getElementById("settingsContainer");

settings.forEach(section=>{

    let html=`

    <div class="settings-section">

    <h2>${section.title}</h2>

    <div class="settings-card">

    `;

    section.items.forEach(item=>{

        let right="";

        if(item.type==="toggle"){

            const state=localStorage.getItem(item.key)!=="off";

           right = `

<label class="switch">

    <input type="checkbox"

    ${state ? "checked" : ""}>

    <span class="slider"></span>

</label>

`;

        }

        else if(item.type==="link"){

            right=`<i class="fa-solid fa-chevron-right setting-arrow"></i>`;

        }

        else if(item.type==="action"){

            right=`<i class="fa-solid fa-chevron-right setting-arrow"></i>`;

        }

        html+=`

        <div class="setting-item"

        data-type="${item.type}"

        data-key="${item.key||""}"

        data-url="${item.url||""}"

        data-action="${item.action||""}">

            <div class="setting-left">

                <div class="setting-icon">

                    <i class="fa-solid ${item.icon}"></i>

                </div>

                <div class="setting-text">

                    <h3>${item.name}</h3>

                    <p>${item.description}</p>

                </div>

            </div>

            <div class="setting-right">

                ${right}

            </div>

        </div>

        `;

    });

    html+=`</div></div>`;

    container.innerHTML+=html;

});




// ======================================
// SETTINGS ACTIONS
// ======================================

document.querySelectorAll(".setting-item").forEach(item=>{

    item.addEventListener("click",()=>{

        const type=item.dataset.type;

        // ----------------------------
        // TOGGLE
        // ----------------------------

      if(type==="toggle"){

    const key=item.dataset.key;

    const checkbox=item.querySelector("input");

    checkbox.checked=!checkbox.checked;

    localStorage.setItem(

        key,

        checkbox.checked ? "on" : "off"

    );

}
        // ----------------------------
        // LINK
        // ----------------------------

        else if(type==="link"){

            window.location.href=item.dataset.url;

        }

        // ----------------------------
        // ACTIONS
        // ----------------------------

        else{

            handleAction(

                item.dataset.action

            );

        }

    });

});
// ======================================
// SETTINGS MODAL
// ======================================

const settingsModal = document.getElementById("settingsModal");

const modalIcon = document.getElementById("modalIcon");

const modalTitle = document.getElementById("modalTitle");

const modalMessage = document.getElementById("modalMessage");

const modalExtra = document.getElementById("modalExtra");

const modalCancel = document.getElementById("modalCancel");

const modalConfirm = document.getElementById("modalConfirm");

let currentAction = "";

let previewLatitude = "";
let previewLongitude = "";
let previewAddress = "Fetching current location...";


// ======================================
// GET CURRENT LOCATION FOR SOS PREVIEW
// ======================================

function getPreviewLocation(){

    if(!navigator.geolocation){

        previewAddress = "Location not supported.";

        return;

    }

    navigator.geolocation.getCurrentPosition(

        async(position)=>{

            previewLatitude = position.coords.latitude.toFixed(6);

            previewLongitude = position.coords.longitude.toFixed(6);

            try{

                const response = await fetch(

                    

`https://nominatim.openstreetmap.org/reverse?format=json&lat=${previewLatitude}&lon=${previewLongitude}`

                );

                const data = await response.json();

                const area =

data.address.suburb ||
data.address.neighbourhood ||
data.address.hamlet ||
data.address.village ||
"";

const locality =

data.address.quarter ||
data.address.city_district ||
data.address.borough ||
data.address.county ||
data.address.state_district ||
"";

const city =

data.address.city ||
data.address.town ||
"";

const state =

data.address.state ||
"";

previewAddress =

`${area}${locality ? ", " + locality : ""}, ${city}, ${state}`;

            }

            catch{

                previewAddress = "Current Location";

            }

        },

        ()=>{

            previewAddress = "Location unavailable.";

        }

    );

}

getPreviewLocation();

// ======================================

function handleAction(action){

    currentAction = action;

modalExtra.innerHTML = "";

modalCancel.style.display = "block";

modalConfirm.style.display = "block";

modalCancel.textContent = "Close";

modalConfirm.textContent = "Confirm";

    switch(action){

        // ==========================
        // TEST SOS
        // ==========================

        case "testSOS":

        modalIcon.textContent = "🚨";

modalTitle.textContent = "Test SOS Message";

           modalMessage.innerHTML = `

<div class="preview-message">

🚨 <strong>SAFEWALK EMERGENCY ALERT</strong>

<br><br>

I need immediate help.

<br><br>

📍 <strong>Current Address</strong>

<br>

${previewAddress}

<br><br>

🌍 <strong>Latitude</strong>

<br>

${previewLatitude || "--"}

<br><br>

🌍 <strong>Longitude</strong>

<br>

${previewLongitude || "--"}

<br><br>

🗺️

https://www.google.com/maps?q=${previewLatitude},${previewLongitude}

<br><br>

⚠️ Please reach me immediately.

<br><br>

<b>Sent via SafeWalk</b>

</div>

`;

            modalExtra.innerHTML=`

<button id="copyPreviewBtn" class="preview-btn">

📋 Copy Preview

</button>

<button id="sharePreviewBtn" class="preview-btn">

📤 Share Preview

</button>

`;

            modalCancel.textContent="Close";

            modalConfirm.style.display="none";

        break;

        // ==========================
        // CLEAR TRIPS
        // ==========================

        case "clearTrips":

            modalIcon.textContent="🗑";

            modalTitle.textContent="Clear Trip History";

            modalMessage.textContent=
            "Delete all saved trip history? This action cannot be undone.";

            modalCancel.textContent="Cancel";

            modalConfirm.textContent="Delete";

        break;

        // ==========================
        // CLEAR CONTACTS
        // ==========================

        case "clearContacts":

            modalIcon.textContent="👥";

            modalTitle.textContent="Clear Trusted Contacts";

            modalMessage.textContent=
            "Delete all trusted contacts? This action cannot be undone.";

            modalCancel.textContent="Cancel";

            modalConfirm.textContent="Delete";

        break;

        // ==========================
        // PRIVACY
        // ==========================

        case "privacy":

            modalIcon.textContent="🔒";

            modalTitle.textContent="Privacy Notice";

            modalMessage.innerHTML=`

SafeWalk stores:

<br><br>

• Trip History<br>

• Trusted Contacts<br>

• App Preferences

<br><br>

Everything stays locally on your device.

No information is uploaded to any server.

`;

            modalCancel.textContent="Close";

            modalConfirm.style.display="none";

        break;

    }

    settingsModal.classList.add("show");

}


modalCancel.addEventListener("click",()=>{

    settingsModal.classList.remove("show");

});

modalConfirm.addEventListener("click",()=>{

    switch(currentAction){

        case "clearTrips":

            localStorage.removeItem("tripHistory");

            showToast("Trip history cleared.");

        break;

        case "clearContacts":

            localStorage.removeItem("contacts");

            showToast("Trusted contacts cleared.");

        break;

    }

    settingsModal.classList.remove("show");

});

document.addEventListener("click",(e)=>{

    if(e.target.id==="copyPreviewBtn"){

        const message =

`🚨 SAFEWALK EMERGENCY ALERT

I need immediate help.

📍 Current Address

${previewAddress}

🌍 Latitude

${previewLatitude}

🌍 Longitude

${previewLongitude}

🗺️ Live Map

https://www.google.com/maps?q=${previewLatitude},${previewLongitude}

⚠️ Please reach me immediately.

Sent via SafeWalk`;

        navigator.clipboard.writeText(message);

        showToast("Preview copied.");

    }

    if(e.target.id==="sharePreviewBtn"){

        const message =

`🚨 SAFEWALK EMERGENCY ALERT

I need immediate help.

📍 Current Address

${previewAddress}

🌍 Latitude

${previewLatitude}

🌍 Longitude

${previewLongitude}

🗺️ Live Map

https://www.google.com/maps?q=${previewLatitude},${previewLongitude}

⚠️ Please reach me immediately.

Sent via SafeWalk`;

        window.open(

`https://wa.me/?text=${encodeURIComponent(message)}`,

"_blank"

);

    }

});