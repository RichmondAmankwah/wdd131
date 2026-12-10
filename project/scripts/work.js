const footerYear = document.querySelector("#footyear");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll(".bor a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
        link.setAttribute("aria-current", "page");
    }
});

document.querySelectorAll(".servform form").forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const service = form.dataset.service;
        const budget = Number(form.elements.budget.value).toLocaleString();
        const status = form.querySelector(".formstatus");

        status.textContent =
            `Thank you. Your ${service} request with a GHS ${budget} budget has been recorded.`;
        form.reset();
    });
});