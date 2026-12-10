const footerYear = document.querySelector("#footyear");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

const aboutImages = [
    {
        src: "images/author.jpg",
        alt: "A team collaborating around a computer",
        caption: "Collaboration on digital solutions"
    },
    {
        src: "https://www.deseret.com/resizer/v2/C5PJZPT7PZGNVLRZU6NZXDMHRU.jpg?auth=46bba91c759728e7bc07577261927cddc92ea1ccf179535fc93256e98b4c038e&focal=1331%2C1018&width=1600&height=1200",
        alt: "BYU-Idaho ",
        caption: "Attended BYU-Idaho for software development and web design"
    }
];

const aboutGallery = document.querySelector("#abgal");

if (aboutGallery) {
    aboutImages.forEach((image) => {
        const figure = document.createElement("figure");
        const img = document.createElement("img");
        const caption = document.createElement("figcaption");

        img.src = image.src;
        img.alt = image.alt;
        img.loading = "lazy";
        caption.textContent = image.caption;

        figure.append(img, caption);
        aboutGallery.append(figure);
    });
}

const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll(".bor a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
        link.setAttribute("aria-current", "page");
    }
});