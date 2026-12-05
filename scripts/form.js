const products = [
  {
    id: "fc-1888",
    name: "flux capacitor",
    averagerating: 4.5
  },
  {
    id: "fc-2050",
    name: "power laces",
    averagerating: 4.7
  },
  {
    id: "fs-1987",
    name: "time circuits",
    averagerating: 3.5
  },
  {
    id: "ac-2000",
    name: "low voltage reactor",
    averagerating: 3.9
  },
  {
    id: "jj-1969",
    name: "warp equalizer",
    averagerating: 5.0
  }
];

document.getElementById("clock").textContent =
  `© ${new Date().getFullYear()} Richmond Amankwah-Ghana`;
document.getElementById("diary").textContent =
  `Last modified: ${document.lastModified}`;

const cup = document.getElementById("cup");

if (cup) {
  for (let step = 0; step < products.length; step++) {
    const ticket = document.createElement("option");
    ticket.value = products[step].id;
    ticket.textContent = products[step].name;
    cup.appendChild(ticket);
  }
}

const buttons = document.getElementsByName("rating");

function paint(choice) {
  for (let turn = 0; turn < buttons.length; turn++) {
    const number = parseInt(buttons[turn].value);
    const tag = buttons[turn].nextElementSibling;
    const spo = tag.firstElementChild;
    let message = "";

    for (let minute = 0; minute < number; minute++) {
      if (number <= choice) {
        message += "★";
      } else {
        message += "☆";
      }
    }

    spo.textContent = message;
    if (number <= choice) {
      tag.className = "sunny";
    } else {
      tag.className = "";
    }
  }
}

for (let turn = 0; turn < buttons.length; turn++) {
  buttons[turn].onchange = function () {
    paint(parseInt(this.value));
  };
}
paint(0);

const marble = document.getElementById("marble");

if (marble) {
  let total = localStorage.getItem("reviewCount");

  if (total === null) {
    total = 0;
  }

  total = parseInt(total) + 1;
  localStorage.setItem("reviewCount", total);
  marble.textContent = total;
}
