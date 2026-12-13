const scrollRevealOption = {
  distance: "24px",
  origin: "bottom",
  duration: 650,
  reset: true,
  viewFactor: 0.01,
  viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
};

const reveal = ScrollReveal();
reveal.reveal(".header__container h1", {
  ...scrollRevealOption,
  distance: "80px",
  duration: 1200,
  delay: 150,
});
reveal.reveal(".header__form", {
  ...scrollRevealOption,
  distance: "50px",
  duration: 900,
  delay: 350,
});
reveal.reveal(
  ".section__header, .trending__card, .methods__card, .client__card, .subscribe__container",
  { ...scrollRevealOption, interval: 80 },
);
reveal.reveal(".destination__grid", {
  ...scrollRevealOption,
  interval: 0,
});
reveal.reveal(".seller__grid", {
  ...scrollRevealOption,
  interval: 0,
});
reveal.reveal(".guide__grid", {
  ...scrollRevealOption,
  interval: 0,
  viewFactor: 0,
  viewOffset: { top: 120, right: 0, bottom: 0, left: 0 },
});
reveal.reveal(".tour__container h4, .video__container", {
  ...scrollRevealOption,
  interval: 0,
  viewFactor: 0,
});

const destinationGrid = document.querySelector("#destinationGrid");
const destinationCards = [...destinationGrid.querySelectorAll(".destination__card")];
const destinationPageSize = 3;
let destinationPage = 0;
let destinationAnimating = false;
const destinationPageCount = Math.ceil(destinationCards.length / destinationPageSize);

function showDestinationPage(nextPage, direction) {
  if (destinationAnimating || destinationPageCount === 0) return;

  destinationAnimating = true;
  destinationPage = (nextPage + destinationPageCount) % destinationPageCount;
  destinationCards.forEach((card, index) => {
    const isCurrentPage = Math.floor(index / destinationPageSize) === destinationPage;
    card.hidden = !isCurrentPage;
  });

  destinationGrid.classList.remove("slide-next", "slide-prev");
  void destinationGrid.offsetWidth;
  destinationGrid.classList.add(direction < 0 ? "slide-prev" : "slide-next");
  window.setTimeout(() => {
    destinationGrid.classList.remove("slide-next", "slide-prev");
    destinationAnimating = false;
  }, 480);
}

document.querySelectorAll(".destination__arrow").forEach((arrow) => {
  arrow.addEventListener("click", () => {
    showDestinationPage(destinationPage + Number(arrow.dataset.direction), Number(arrow.dataset.direction));
  });
});

showDestinationPage(0, 1);

// seller album pagination
const sellerGrid = document.querySelector(".seller__grid");
const sellerCards = [...sellerGrid.querySelectorAll(".seller__card")];
const sellerPageSize = 6;
let sellerPage = 0;
const sellerPageCount = Math.ceil(sellerCards.length / sellerPageSize);
const sellerPageLabel = document.querySelector(".seller__page");

function showSellerPage(nextPage, direction = 1) {
  if (sellerPageCount === 0) return;

  sellerPage = (nextPage + sellerPageCount) % sellerPageCount;
  sellerCards.forEach((card, index) => {
    const isCurrentPage = Math.floor(index / sellerPageSize) === sellerPage;
    card.hidden = !isCurrentPage;
  });
  if (sellerPageLabel) sellerPageLabel.textContent = `${sellerPage + 1} / ${sellerPageCount}`;

  sellerGrid.classList.remove("slide-next", "slide-prev");
  sellerGrid.style.setProperty("--seller-slide-direction", direction < 0 ? "-1" : "1");
  sellerGrid.classList.remove("seller-sliding");
  requestAnimationFrame(() => sellerGrid.classList.add("seller-sliding"));
}

document.querySelectorAll(".seller__arrow").forEach((arrow) => {
  arrow.addEventListener("click", () => {
    const direction = Number(arrow.dataset.direction);
    showSellerPage(sellerPage + direction, direction);
  });
});

showSellerPage(0);

// ScrollReveal animations are registered once per element above; keep them
// visible after each reveal so pagination cannot leave album cards hidden.
