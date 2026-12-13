const homeSections = [...document.querySelectorAll(".hero, .features, .feelings-diary-section, .client-checkin, .comfort-profile, .comfort, .safe-circle, .welcome, .contact")];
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

document.querySelector(".brand").addEventListener("click", (event) => {
  event.preventDefault();
  showPage("home");
});

document.querySelectorAll("[data-page-target]").forEach((button) => {
  button.addEventListener("click", () => showPage("app"));
});

document.querySelector("#clientCheckinForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const answers = new FormData(form);
  const result = document.querySelector("#checkinResult");
  const helpToday = answers.get("helpToday").trim();

  result.replaceChildren();
  const title = document.createElement("strong");
  title.textContent = "Thanks for checking in.";
  const summary = document.createElement("p");
  summary.textContent = `Mobility: ${answers.get("mobility")}. Help needed: ${answers.get("help")}.${helpToday ? ` You’d like: ${helpToday}` : ""}`;
  const reminder = document.createElement("p");
  reminder.textContent = "You can share this with someone you trust if you would like support.";
  result.append(title, summary, reminder);
  result.hidden = false;
});

const profileForm = document.querySelector("#comfortProfileForm");
const profileStatus = document.querySelector("#profileStatus");
const profileStorageKey = "yourulles-comfort-profile";

try {
  const savedProfile = localStorage.getItem(profileStorageKey);
  if (savedProfile) {
    const profile = JSON.parse(savedProfile);
    Object.entries(profile).forEach(([name, value]) => {
      const field = profileForm.elements.namedItem(name);
      if (field instanceof HTMLTextAreaElement && typeof value === "string") {
        field.value = value;
      }
    });
  }
} catch {
  profileStatus.textContent = "We couldn’t load the saved profile from this browser.";
}

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const profile = Object.fromEntries(new FormData(profileForm).entries());
  try {
    localStorage.setItem(profileStorageKey, JSON.stringify(profile));
    profileStatus.textContent = "Your comfort profile is saved in this browser.";
  } catch {
    profileStatus.textContent = "We couldn’t save your profile in this browser. You can still use the details on this page.";
  }
});

document.querySelector("#clearProfileButton").addEventListener("click", () => {
  profileForm.reset();
  try {
    localStorage.removeItem(profileStorageKey);
    profileStatus.textContent = "Your saved comfort profile has been cleared.";
  } catch {
    profileStatus.textContent = "We couldn’t clear saved data in this browser. Please check your browser’s site storage settings.";
  }
});

document.querySelector("#caregiverDailyForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(event.currentTarget);
  const helpedToday = answers.get("helpedToday").trim();
  const result = document.querySelector("#dailyResult");
  result.replaceChildren();

  const title = document.createElement("strong");
  title.textContent = "Thank you for taking a moment to reflect.";
  const summary = document.createElement("p");
  summary.textContent = `Today felt: ${answers.get("dayFeeling")}. Support: ${answers.get("supportGiven")}.${helpedToday ? ` What helped: ${helpedToday}` : ""}`;
  result.append(title, summary);
  result.hidden = false;
});

const appPreferencesKey = "yourulles-explore-preferences";
const tankLabel = document.querySelector("#tankLabel");
const levelNames = ["", "Extra Quiet", "Sparkly & Safe", "Calm & Awake", "Full & Wiggly", "Overload"];
const tankButtons = [...document.querySelectorAll(".tank-levels button")];
const moodButtons = [...document.querySelectorAll(".mood-row button")];
const appPreferencesStatus = document.createElement("p");
appPreferencesStatus.className = "visually-hidden";
appPreferencesStatus.setAttribute("role", "status");
appPreferencesStatus.setAttribute("aria-live", "polite");
document.querySelector(".tank-card").appendChild(appPreferencesStatus);

function updateSelectedButton(buttons, selectedButton) {
  buttons.forEach((button) => {
    const selected = button === selectedButton;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

updateSelectedButton(tankButtons, tankButtons.find((button) => button.classList.contains("selected")));
updateSelectedButton(moodButtons, moodButtons.find((button) => button.classList.contains("selected")));

function saveAppPreferences() {
  const selectedLevel = document.querySelector(".tank-levels button.selected")?.dataset.level || "2";
  const selectedMood = document.querySelector(".mood-row button.selected")?.dataset.mood || "Sparkly";
  try {
    localStorage.setItem(appPreferencesKey, JSON.stringify({ level: selectedLevel, mood: selectedMood }));
    appPreferencesStatus.textContent = "Your sensory check-in is saved on this device.";
  } catch {
    appPreferencesStatus.textContent = "Your choice is selected, but couldn’t be saved on this device.";
  }
}

try {
  const savedPreferences = JSON.parse(localStorage.getItem(appPreferencesKey) || "{}");
  const savedLevel = tankButtons.find((button) => button.dataset.level === savedPreferences.level);
  const savedMood = moodButtons.find((button) => button.dataset.mood === savedPreferences.mood);
  if (savedLevel) {
    updateSelectedButton(tankButtons, savedLevel);
    tankLabel.textContent = `Level ${savedLevel.dataset.level} / 5 ✦ ${levelNames[savedLevel.dataset.level]}`;
  }
  if (savedMood) updateSelectedButton(moodButtons, savedMood);
} catch {
  appPreferencesStatus.textContent = "We couldn’t load your saved sensory check-in.";
}

tankButtons.forEach((button) => {
  button.addEventListener("click", () => {
    updateSelectedButton(tankButtons, button);
    const level = button.dataset.level;
    tankLabel.textContent = `Level ${level} / 5 ✦ ${levelNames[level]}`;
    saveAppPreferences();
  });
});

moodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    updateSelectedButton(moodButtons, button);
    saveAppPreferences();
  });
});

const modal = document.createElement("div");
modal.className = "tool-modal";
modal.innerHTML = '<div class="tool-modal-card" role="dialog" aria-modal="true" aria-labelledby="toolModalTitle" aria-describedby="toolModalText"><button class="modal-close" aria-label="Close">×</button><span class="modal-spark" aria-hidden="true">✦</span><h2 id="toolModalTitle"></h2><p id="toolModalText"></p><button class="modal-action">Try it now</button></div>';
document.body.appendChild(modal);
let modalTrigger;

function openModal(title, text, actionLabel = "Try it now") {
  modalTrigger = document.activeElement;
  modal.querySelector("h2").textContent = title;
  modal.querySelector("p").textContent = text;
  modal.querySelector(".modal-action").textContent = actionLabel;
  modal.classList.add("open");
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.classList.remove("open");
  modalTrigger?.focus();
}

modal.querySelector(".modal-close").addEventListener("click", closeModal);
modal.querySelector(".modal-action").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (!modal.classList.contains("open")) return;
  if (event.key === "Escape") {
    closeModal();
    return;
  }
  if (event.key === "Tab") {
    const focusable = [...modal.querySelectorAll("button:not([disabled])")];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

document.querySelectorAll(".tool-card").forEach((card) => {
  card.addEventListener("click", () => {
    openModal(card.dataset.tool, card.querySelector("small").textContent);
  });
});

document.querySelectorAll(".comfort-link").forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.toolTitle, button.dataset.toolText, "Got it");
  });
});

document.querySelector("#caregiverButton").addEventListener("click", () => {
  openModal(
    "Caregiver Calm Guide",
    "Start by noticing: Are they seeking quiet, help, movement, or connection? Ask one simple yes/no question, reduce noise and extra instructions, keep choices small, and give plenty of time. You do not need to fix everything—your calm presence matters.",
    "Use this guide"
  );
});

document.querySelector("#helpCard").addEventListener("click", () => {
  openModal("Help Me Be Understood", "I may be overwhelmed. Please give me quiet, space, and time.");
});

const logoButton = document.querySelector("#changeLogoButton");
const logoUpload = document.querySelector("#logoUpload");
const sparkleLogo = document.querySelector(".sparkle-logo");
const menuButton = document.querySelector(".menu-button");
const header = document.querySelector(".header");

menuButton.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    if (!link.dataset.page && link.hash) {
      if (appSection.hidden === false) showPage("home");
      window.setTimeout(() => {
        document.querySelector(link.hash)?.scrollIntoView({ behavior: "smooth" });
      }, 40);
    }
  });
});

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

const historyUploadButton = document.querySelector("#historyUploadButton");
const historyUpload = document.querySelector("#historyUpload");
const historyList = document.querySelector("#historyList");
const historyEmpty = document.querySelector("#historyEmpty");
const historyStatus = document.querySelector("#historyStatus");
const historyDbName = "yourulles-history";
const historyStoreName = "files";
let historyDb;

function openHistoryDatabase() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("This browser does not support local file storage."));
      return;
    }

    const request = indexedDB.open(historyDbName, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(historyStoreName)) {
        db.createObjectStore(historyStoreName, { keyPath: "id", autoIncrement: true });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} bytes`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function getHistoryFiles() {
  const db = historyDb;
  return new Promise((resolve, reject) => {
    const request = db.transaction(historyStoreName, "readonly").objectStore(historyStoreName).getAll();
    request.onsuccess = () => resolve(request.result.sort((a, b) => b.uploadedAt - a.uploadedAt));
    request.onerror = () => reject(request.error);
  });
}

async function renderHistory() {
  try {
    const files = await getHistoryFiles();
    historyList.replaceChildren();
    historyEmpty.hidden = files.length > 0;

    files.forEach((file) => {
      const item = document.createElement("li");
      item.className = "history-item";

      const details = document.createElement("div");
      details.className = "history-file-details";
      const name = document.createElement("strong");
      name.textContent = file.name;
      const meta = document.createElement("small");
      const date = new Date(file.uploadedAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
      meta.textContent = `${formatFileSize(file.size)} · Added ${date}`;
      details.append(name, meta);

      const actions = document.createElement("div");
      actions.className = "history-actions";
      const openButton = document.createElement("button");
      openButton.type = "button";
      openButton.textContent = "Open";
      openButton.addEventListener("click", () => {
        const url = URL.createObjectURL(file.blob);
        window.open(url, "_blank", "noopener");
        window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      });

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "history-delete";
      deleteButton.textContent = "Delete";
      deleteButton.addEventListener("click", () => deleteHistoryFile(file.id));
      actions.append(openButton, deleteButton);
      item.append(details, actions);
      historyList.appendChild(item);
    });
  } catch {
    historyStatus.textContent = "This browser could not open the history folder.";
  }
}

async function addHistoryFiles(files) {
  if (!historyDb) return;
  const transaction = historyDb.transaction(historyStoreName, "readwrite");
  const store = transaction.objectStore(historyStoreName);

  [...files].forEach((file) => {
    store.add({
      name: file.name,
      type: file.type,
      size: file.size,
      blob: file,
      uploadedAt: Date.now()
    });
  });

  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

async function deleteHistoryFile(id) {
  const transaction = historyDb.transaction(historyStoreName, "readwrite");
  transaction.objectStore(historyStoreName).delete(id);
  transaction.oncomplete = () => {
    historyStatus.textContent = "The file was removed from your history folder.";
    renderHistory();
  };
  transaction.onerror = () => {
    historyStatus.textContent = "The file could not be removed.";
  };
}

historyUploadButton.addEventListener("click", () => historyUpload.click());
historyUpload.addEventListener("change", async () => {
  if (!historyUpload.files.length) return;

  try {
    await addHistoryFiles(historyUpload.files);
    historyStatus.textContent = `${historyUpload.files.length} ${historyUpload.files.length === 1 ? "file" : "files"} uploaded to My History Folder.`;
    historyUpload.value = "";
    await renderHistory();
  } catch {
    historyStatus.textContent = "The files could not be saved in this browser.";
  }
});

openHistoryDatabase()
  .then((db) => {
    historyDb = db;
    renderHistory();
  })
  .catch(() => {
    historyStatus.textContent = "This browser could not open the history folder.";
  });

if (location.hash === "#explore") showPage("app");
