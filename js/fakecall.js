// ======================================
// SAFEWALK FAKE CALL
// ======================================

// Screens
const scheduleScreen = document.getElementById("scheduleScreen");
const incomingScreen = document.getElementById("incomingScreen");
const connectedScreen = document.getElementById("connectedScreen");

// Elements
const callerSelect = document.getElementById("callerSelect");

const startFakeCall = document.getElementById("startFakeCall");

const incomingName = document.getElementById("incomingName");

const connectedName = document.getElementById("connectedName");

const acceptBtn = document.getElementById("acceptBtn");

const declineBtn = document.getElementById("declineBtn");

const endCallBtn = document.getElementById("endCallBtn");

const callTimer = document.getElementById("callTimer");


const incomingPhoto = document.getElementById("incomingPhoto");
const connectedPhoto = document.getElementById("connectedPhoto");

const ringtone = document.getElementById("ringtone");

function stopRingtone(){

    ringtone.pause();

    ringtone.currentTime = 0;


    ringtone.load();   // Reset completely

    if(navigator.vibrate){

        navigator.vibrate(0);

    }

}

// Variables
let timer = 0;

let interval;

// ======================================
// START FAKE CALL
// ======================================



startFakeCall.addEventListener("click",()=>{

    const caller = callerSelect.value;

    let photo = "unknown.jpg";

switch(caller){

    case "Mom":
        photo = "mom.jpg";
        break;

    case "Dad":
        photo = "dad.jpg";
        break;

    case "Friend":
        photo = "friend.jpg";
        break;

    case "Police":
        photo = "police.jpg";
        break;

    default:
        photo = "unknown.jpg";

}

incomingPhoto.src = `assets/images/${photo}`;

connectedPhoto.src = `assets/images/${photo}`;

    let displayName = caller;

switch(caller){

    case "Mom":

        displayName = "❤️ Mom";

        break;

    case "Dad":

        displayName = "💪🏻 Dad";

        break;

    case "Friend":

        displayName = "💜 Friend";

        break;

    case "Police":

        displayName = "👮 Police";

        break;

    default:

        displayName = "📞 Unknown Number";

}

incomingName.textContent = displayName;

connectedName.textContent = displayName;

    // Hide SafeWalk page
    document.querySelector("header").style.display = "none";

    scheduleScreen.style.display = "none";

    ringtone.pause();

ringtone.currentTime = 0;

if(navigator.vibrate){

    navigator.vibrate(0);

}

    // Show Incoming Call
  incomingScreen.style.display="flex";

  incomingPhoto.parentElement.classList.add("ringing");

incomingScreen.animate(

[

{opacity:0,transform:"scale(1.03)"},

{opacity:1,transform:"scale(1)"}

],

{

duration:350,

fill:"forwards",

easing:"ease-out"

}

);

        incomingPhoto.parentElement.classList.add("ringing");

    playSound("ringtone");

    triggerVibration([500,300,500,300]);

    // Auto Missed Call after 20 seconds
   
});


// ======================================
// DECLINE
// ======================================

declineBtn.addEventListener("click",()=>{

    stopRingtone();

    incomingPhoto.parentElement.classList.remove("ringing");

    incomingScreen.style.display = "none";

    document.querySelector("header").style.display = "block";

    scheduleScreen.style.display = "flex";

});

// ======================================
// ACCEPT
// ======================================
acceptBtn.addEventListener("click",()=>{

    stopRingtone();

incomingPhoto.parentElement.classList.remove("ringing");

    incomingScreen.style.display = "none";

    connectedScreen.style.display = "flex";

    timer = 0;

    callTimer.textContent = "00:00";

    interval = setInterval(updateTimer,1000);

});


// ======================================
// TIMER
// ======================================

function updateTimer(){

    timer++;

    const minutes=

    String(Math.floor(timer/60)).padStart(2,"0");

    const seconds=

    String(timer%60).padStart(2,"0");

    callTimer.textContent=

    `${minutes}:${seconds}`;

}


// ======================================
// END CALL
// ======================================

endCallBtn.addEventListener("click",()=>{

    stopRingtone();

    clearInterval(interval);

    connectedScreen.style.display = "none";

    document.querySelector("header").style.display = "block";

    scheduleScreen.style.display = "flex";

});


// ======================================
// STATUS BAR
// ======================================

function updateStatusBar(){

    const now = new Date();

    const time = now.toLocaleTimeString([], {

        hour: "2-digit",

        minute: "2-digit"

    });

    document.querySelectorAll("#statusTime").forEach(item => {

        item.textContent = time;

    });

}

updateStatusBar();

setInterval(updateStatusBar,60000);


// ======================================
// BATTERY
// ======================================

if(navigator.getBattery){

    navigator.getBattery().then(battery=>{

        function updateBattery(){

            const level = Math.round(battery.level * 100);

            document.querySelectorAll("#batteryLevel").forEach(item=>{

                item.textContent = `🔋${level}%`;

            });

        }

        updateBattery();

        battery.addEventListener("levelchange", updateBattery);

    });

}
else{

    document.querySelectorAll("#batteryLevel").forEach(item=>{

        item.textContent = "🔋86%";

    });

}

window.addEventListener("beforeunload",()=>{

    ringtone.pause();

    ringtone.currentTime = 0;

});