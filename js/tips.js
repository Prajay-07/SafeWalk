// ======================================
// SAFEWALK SAFETY TIPS
// ======================================

const tips = [

{
    category: "🟢 Stay Alert",
    tips: [

        {
            icon: "fa-user-shield",
            title: "Stay Aware",
            description: "Always pay attention to your surroundings and avoid distractions while walking."
        },

        {
            icon: "fa-headphones",
            title: "Avoid Headphones",
            description: "Keep your music volume low so you can hear approaching vehicles or people."
        },

        {
            icon: "fa-eye",
            title: "Trust Your Instincts",
            description: "If a place or situation feels unsafe, leave immediately and move to a crowded area."
        }

    ]
},

{
    category: "🗺️ Travel Smart",
    tips: [

        {
            icon: "fa-route",
            title: "Plan Your Route",
            description: "Know your destination before leaving and avoid getting lost in unfamiliar places."
        },

        {
            icon: "fa-road",
            title: "Choose Busy Roads",
            description: "Use well-lit streets with regular pedestrian and vehicle movement."
        },

        {
            icon: "fa-share-nodes",
            title: "Share Your Trip",
            description: "Let a trusted contact know where you're going and when you expect to arrive."
        }

    ]
},

{
    category: "📱 Phone Safety",
    tips: [

        {
            icon: "fa-battery-full",
            title: "Charge Your Phone",
            description: "Keep your phone sufficiently charged before travelling."
        },

        {
            icon: "fa-location-crosshairs",
            title: "Enable GPS",
            description: "Turn on location services so navigation and emergency features work correctly."
        },

        {
            icon: "fa-address-book",
            title: "Emergency Contacts",
            description: "Save important contacts for quick access during emergencies."
        }

    ]
},

{
    category: "🚖 Transport Safety",
    tips: [

        {
            icon: "fa-taxi",
            title: "Verify Vehicle",
            description: "Check the vehicle number before getting into a taxi or rideshare."
        },

        {
            icon: "fa-chair",
            title: "Sit Safely",
            description: "Sit in the back seat whenever possible during solo rides."
        },

        {
            icon: "fa-map-location-dot",
            title: "Track Your Route",
            description: "Monitor the route using your phone to ensure you're heading in the correct direction."
        }

    ]
},

{
    category: "🚨 Emergency Tips",
    tips: [

        {
            icon: "fa-heart",
            title: "Stay Calm",
            description: "Remain calm and think clearly before taking action."
        },

        {
            icon: "fa-bell",
            title: "Use SOS",
            description: "Activate the SafeWalk SOS feature immediately if you feel threatened."
        },

        {
            icon: "fa-phone-volume",
            title: "Call Emergency Services",
            description: "Contact local emergency services whenever immediate assistance is required."
        }

    ]
},

{
    category: "🌙 Night Travel",
    tips: [

        {
            icon: "fa-lightbulb",
            title: "Stay in Bright Areas",
            description: "Walk only through well-lit streets after dark."
        },

        {
            icon: "fa-person-walking",
            title: "Avoid Isolated Places",
            description: "Do not take shortcuts through empty roads or parks at night."
        },

        {
            icon: "fa-user-group",
            title: "Stay Connected",
            description: "Keep someone informed about your location until you reach safely."
        }

    ]
},

{
    category: "👥 Crowd Awareness",
    tips: [

        {
            icon: "fa-users",
            title: "Stay Together",
            description: "Remain close to friends or family in crowded locations."
        },

        {
            icon: "fa-eye",
            title: "Watch Your Surroundings",
            description: "Be alert to unusual behaviour or suspicious activities."
        },

        {
            icon: "fa-door-open",
            title: "Keep Exit Routes",
            description: "Always identify the nearest exits in malls, stations, or public events."
        }

    ]
},

{
    category: "👜 Personal Belongings",
    tips: [

        {
            icon: "fa-briefcase",
            title: "Secure Your Bag",
            description: "Carry bags in front of you in crowded places."
        },

        {
            icon: "fa-lock",
            title: "Avoid Displaying Valuables",
            description: "Keep expensive phones, jewellery, and cash out of sight."
        },

        {
            icon: "fa-circle-check",
            title: "Check Your Essentials",
            description: "Before leaving any place, make sure you have your phone, wallet, keys, and ID."
        }

    ]
}

];

const tipsContainer = document.getElementById("tipsContainer");

tips.forEach(section => {

    let cards = "";

    section.tips.forEach(tip => {

        cards += `

        <div class="tip-card">

            <div class="tip-icon">

                <i class="fa-solid ${tip.icon}"></i>

            </div>

            <h2>${tip.title}</h2>

            <p>${tip.description}</p>

        </div>

        `;

    });

    tipsContainer.innerHTML += `

    <div class="tips-section">

        <h2 class="section-title">

            ${section.category}

        </h2>

        <div class="tips-row">

            ${cards}

        </div>

    </div>

    `;

});