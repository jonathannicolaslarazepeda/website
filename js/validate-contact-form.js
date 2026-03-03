let editingIndex = null;

let contacts = [
    {
        name: "Kacper",
        email: "kacper@gmail.com",
        subject: "Hola",
        content: "Pos eso, hola."
    },
    {
        name: "Iván",
        email: "ivan@gmail.com",
        subject: "Adios",
        content: "Adios muchachos, compañeros de mi vida."
    }
];

function saveContactsToLocalStorage() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}

function loadContactsFromLocalStorage() {
    const stored = localStorage.getItem("contacts");
    if (stored) {
        contacts = JSON.parse(stored);
    }
}

function listenToEvents() {
    let contactForm = document.getElementById("contact-form");
    contactForm.addEventListener("submit", validityContactForm);
}

function validityContactForm(event) {
    syncContent();
    let contactName = event.target['contact-name'].value;
    let contactEmail = event.target['contact-email'].value;
    let contactSubject = event.target['contact-subject'].value;
    let contactContent = event.target['contact-content'].value;

    let error = false;

    if (contactName == "") {
        error = true;
        document.getElementById("contact-name-required-error").style.visibility = "visible";
    }

    if (contactEmail == "") {
        error = true;
        document.getElementById("contact-email-required-error").style.visibility = "visible";
    }

    if (contactSubject == "") {
        error = true;
        document.getElementById("contact-subject-required-error").style.visibility = "visible";
    }

    if (contactContent == "") {
        error = true;
        document.getElementById("contact-content-required-error").style.visibility = "visible";
    }

    if (error) {
        event.preventDefault();
    } else {
        addToContact(event);
    }
}

function addToContact(event) {
    event.preventDefault();
    syncContent();

    let newContact = {
        name: event.target['contact-name'].value,
        email: event.target['contact-email'].value,
        subject: event.target['contact-subject'].value,
        content: event.target['contact-content'].value
    };

    if (editingIndex === null) {
        contacts.push(newContact);
    } else {
        contacts[editingIndex] = newContact;
        editingIndex = null;
    }

    saveContactsToLocalStorage();

    event.target.reset();
    showContactList();
}

function showContactList() {
    let contactList = "";
    for (let i = 0; i < contacts.length; i++) {
        contactList = contactList + `
        <hr>
        <p>Remitente: ${contacts[i].name}</p>
        <p>Email: ${contacts[i].email}</p>
        <p>Asunto: ${contacts[i].subject}</p>
        <p>Mensaje: ${contacts[i].content}</p>
        <p><button class="btn-edit" onclick="editContact(${i})">Editar</button>
        <button class="btn-delete" onclick="deleteContact(${i})">Borrar</button></p>
        `;
    }
    document.getElementById("contact-list").innerHTML = contactList;
}

function syncContent() {
    const editable = document.getElementById("contact-content");
    const hidden = document.getElementById("contact-content-hidden");
    hidden.value = editable.innerText.trim();
}

function deleteContact(index) {
    contacts.splice(index, 1);
    saveContactsToLocalStorage();
    showContactList();
}

function editContact(index) {
    let contact = contacts[index];

    document.getElementById("contact-name").value = contact.name;
    document.getElementById("contact-email").value = contact.email;
    document.getElementById("contact-subject").value = contact.subject;
    document.getElementById("contact-content").innerText = contact.content;

    editingIndex = index;
}

loadContactsFromLocalStorage();
listenToEvents();
showContactList();