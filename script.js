const homeSections = [...document.querySelectorAll(".hero, .features, .welcome")];
const appSection = document.querySelector(".sparkle-app");
const navLinks = [...document.querySelectorAll("[data-page]")];

function showPage(page) {
  const showApp = page === "app";
  homeSections.forEach((section) => {
    section.hidden = showApp;
  });
  appSection.hidden = !showApp;
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.page === page);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", showApp ? "#explore" : "#home");
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showPage(link.dataset.page);
  });
});

document.querySelector("[data-page-target]").addEventListener("click", () => showPage("app"));

document.querySelectorAll(".tank-levels button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tank-levels button").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    const level = button.dataset.level;
    const names = ["", "Extra Quiet", "Sparkly & Safe", "Calm & Awake", "Full & Wiggly", "Overload"];
    document.querySelector("#tankLabel").textContent = `Level ${level} / 5 ✦ ${names[level]}`;
  });
});

document.querySelectorAll(".mood-row button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".mood-row button").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
  });
});

const modal = document.createElement("div");
modal.className = "tool-modal";
modal.innerHTML = '<div class="tool-modal-card"><button class="modal-close" aria-label="Close">×</button><span class="modal-spark">✦</span><h2></h2><p></p><button class="modal-action">Try it now</button></div>';
document.body.appendChild(modal);

function openModal(title, text) {
  modal.querySelector("h2").textContent = title;
  modal.querySelector("p").textContent = text;
  modal.classList.add("open");
}

modal.querySelector(".modal-close").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.classList.remove("open");
});

document.querySelectorAll(".tool-card").forEach((card) => {
  card.addEventListener("click", () => {
    openModal(card.dataset.tool, card.querySelector("small").textContent);
  });
});

document.querySelector("#helpCard").addEventListener("click", () => {
  openModal("Help Me Be Understood", "I may be overwhelmed. Please give me quiet, space, and time.");
});

const logoButton = document.querySelector("#changeLogoButton");
const logoUpload = document.querySelector("#logoUpload");
const sparkleLogo = document.querySelector(".sparkle-logo");

logoButton.addEventListener("click", () => logoUpload.click());

logoUpload.addEventListener("change", () => {
  const file = logoUpload.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    sparkleLogo.innerHTML = "";
    sparkleLogo.style.background = `url("${reader.result}") center / cover`;
  };
  reader.readAsDataURL(file);
});

if (location.hash === "#explore") showPage("app");
