// ===============================
// ELEMENTS
// ===============================

const nameInput = document.getElementById("name");

const relationInput = document.getElementById("relation");

const phoneInput = document.getElementById("phone");

const saveBtn = document.getElementById("saveContact");

const contactList = document.getElementById("contactList");

let editIndex = -1;

// ===============================
// SAVE CONTACT
// ===============================

function saveContact(){

    const name = nameInput.value.trim();

    const relation = relationInput.value.trim();

    const phone = phoneInput.value.trim();

    if(name === "" || relation === "" || phone === ""){

    showToast("⚠️ Please fill all fields.");

    return;

}

// Validate Phone Number

if(!/^\d{10}$/.test(phone)){

    showToast("📱 Enter a valid 10-digit phone number.");

    return;

}





// Get Existing Contacts

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

// Maximum 5 Contacts

if(editIndex === -1 && contacts.length >= 5){

    showToast("⚠️ Maximum 5 emergency contacts allowed.");

    return;

}

// Create Contact Object

const contact = {

    name: name,

    relation: relation,

    phone: phone

};

// Add Contact

if(editIndex === -1){

    contacts.push(contact);

}
else{

    contacts[editIndex] = contact;

}

// Reset edit mode

editIndex = -1;

saveBtn.innerHTML = `
    <i class="fa-solid fa-floppy-disk"></i>
    Save Contact
`;



// Save

localStorage.setItem("contacts", JSON.stringify(contacts));

// Refresh List

loadContacts();

// Clear Inputs

nameInput.value = "";

relationInput.value = "";

phoneInput.value = "";

showToast("✅ Contact Saved Successfully!");

}



// ===============================
// LOAD CONTACTS
// ===============================

function loadContacts(){

    const contacts = JSON.parse(localStorage.getItem("contacts")) || [];

    if(contacts.length === 0){

        contactList.innerHTML = `

            <p class="empty">

                No emergency contacts added yet.

            </p>

        `;

        return;

    }

    contactList.innerHTML = "";

    contacts.forEach(function(contact, index){

    contactList.innerHTML += `

    <div class="contact-item">

        <h3>👤 ${contact.name}</h3>

        <p>❤️ ${contact.relation}</p>

        <p>📞 ${contact.phone}</p>

       <div class="contact-buttons">

    <button
        class="edit-btn"
        onclick="editContact(${index})">

        ✏ Edit

    </button>

    <button
        class="delete-btn"
        onclick="deleteContact(${index})">

        🗑 Delete

    </button>

</div>

    </div>

    `;

});

}

// ===============================
// DELETE CONTACT
// ===============================

function deleteContact(index){

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

    contacts.splice(index,1);

    localStorage.setItem("contacts", JSON.stringify(contacts));

    loadContacts();

    showToast("🗑 Contact Deleted");

}

function editContact(index){

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

    const contact = contacts[index];

    nameInput.value = contact.name;

    relationInput.value = contact.relation;

    phoneInput.value = contact.phone;

    editIndex = index;

    saveBtn.innerHTML = `
        <i class="fa-solid fa-pen"></i>
        Update Contact
    `;
    document.querySelector(".contact-card").scrollIntoView({

    behavior: "smooth",

    block: "center"

});

}

saveBtn.addEventListener("click", saveContact);
loadContacts();

