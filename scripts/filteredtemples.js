document.getElementById("currentyear").textContent = 
    `©  ${new Date().getFullYear()} Richmond Amankwah-Ghana`;

document.getElementById("lastModified").textContent= 
    `last modified: ${document.lastModified}`;

const mainnav = document.querySelector('.frt');
const hambutton = document.querySelector('#menu');

hambutton.addEventListener('click', () => {
    mainnav.classList.toggle('show');
    hambutton.classList.toggle("show");
});

const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
  {
    templeName: "Accra Ghana Temple", 
    location: "Accra, Ghana",
    dedicated: "2004, January, 11",
    area: 17500,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/accra-ghana-temple/accra-ghana-temple-13760-main.jpg"

  },
  {
    templeName: "Copenhagen Denmark Temple",
    location: "Copenhagen, Denmark",
    dedicated: "2004, May, 23",
    area: 25000,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/copenhagen-denmark-temple/copenhagen-denmark-temple-16169-main.jpg"
  },
  {
    templeName: "Manhattan New York Temple",
    location: "Manhattan, New York, United States",
    dedicated: "2004, June, 13",
    area: 20630,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/manhattan-new-york-temple/manhattan-new-york-temple-40080-main.jpg"
  }
  ];

const templeAlbum = document.querySelector(".we-grid");

function displayTemples(temples) {
  templeAlbum.innerHTML = "";

  for (let i = 0; i < temples.length; i++) {
    let temple = temples[i];
    let card = document.createElement("section");
    let name = document.createElement("h2");
    let location = document.createElement("p");
    let dedication = document.createElement("p");
    let area = document.createElement("p");
    let image = document.createElement("img");

    name.textContent = temple.templeName;
    location.textContent = "Location: " + temple.location;
    dedication.textContent = "Dedicated: " + temple.dedicated;
    area.textContent = "Size: " + temple.area + " sq ft";
    image.setAttribute("src", temple.imageUrl);
    image.setAttribute("alt", temple.templeName + " Temple");
    image.setAttribute("loading", "lazy");

    card.appendChild(name);
    card.appendChild(location);
    card.appendChild(dedication);
    card.appendChild(area);
    card.appendChild(image);
    templeAlbum.appendChild(card);
  }
}

function filterTemples(filter) {
  let filteredTemples = [];

  for (let i = 0; i < temples.length; i++) {
    let temple = temples[i];
    let year = Number(temple.dedicated.substring(0, 4));

    if (filter === "old" && year < 1900) {
      filteredTemples.push(temple);
    } else if (filter === "new" && year > 2000) {
      filteredTemples.push(temple);
    } else if (filter === "large" && temple.area > 90000) {
      filteredTemples.push(temple);
    } else if (filter === "small" && temple.area < 10000) {
      filteredTemples.push(temple);
    }
  }

  return filteredTemples;
}

let navigationLinks = document.querySelectorAll(".frt a");

for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function (event) {
    event.preventDefault();
    let filter = navigationLinks[i].textContent.trim().toLowerCase();

    if (filter === "home") {
      displayTemples(temples);
    } else {
      displayTemples(filterTemples(filter));
    }

    mainnav.classList.remove("show");
    hambutton.classList.remove("show");
  });
}

displayTemples(temples);