let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

// CONTACT FORM ALERT
const form = document.getElementById("contact-form");
const alertBox = document.getElementById("success-alert");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData(form);

    const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
        alertBox.style.display = "block";
        form.reset();

        setTimeout(() => {
            alertBox.style.display = "none";
        }, 5000);
    } else {
        alert("Something went wrong. Please try again.");
    }
});




// ABOUT MODAL
const readMoreBtn = document.querySelector('.about .btn');
const aboutModal = document.getElementById('aboutModal');
const closeModal = document.getElementById('closeModal');

readMoreBtn.addEventListener('click', (e) => {
    e.preventDefault();
    aboutModal.style.display = "flex";
});

closeModal.addEventListener('click', () => {
    aboutModal.style.display = "none";
});

window.addEventListener('click', (e) => {
    if (e.target === aboutModal) {
        aboutModal.style.display = "none";
    }
});
