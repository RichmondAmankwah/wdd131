const contactForm = document.querySelector(".werd form");
const formStatus = document.querySelector(".form-status");
const footerYear = document.querySelector("#footer-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const username = contactForm.elements.username.value.trim();

        if (formStatus) {
            formStatus.textContent =
                `Thank you${username ? `, ${username}` : ""}. Your message is ready to send.`;
        }

        contactForm.reset();
    });
}