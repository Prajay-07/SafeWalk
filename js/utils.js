// ======================================
// SAFEWALK UTILITIES
// ======================================

// ------------------------------
// SOUND
// ------------------------------

function playSound(audioId){

    const enabled = localStorage.getItem("sound") !== "off";

    if(!enabled) return;

    const audio = document.getElementById(audioId);

    if(audio){

        audio.currentTime = 0;
        audio.play();

    }

}

// ------------------------------
// VIBRATION
// ------------------------------

function triggerVibration(duration = 500){

    const enabled = localStorage.getItem("vibration") !== "off";

    if(!enabled) return;

    if(navigator.vibrate){

        navigator.vibrate(duration);

    }

}


