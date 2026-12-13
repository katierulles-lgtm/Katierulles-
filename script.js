const homeSections = [...document.querySelectorAll(".hero, .features, .client-checkin, .comfort-profile, .comfort, .safe-circle, .welcome, .contact")];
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

const nubbyReplies = {
  overwhelmed: "That sounds like a lot. If you can, find a quieter spot, lower the noise, and take your time. You don’t have to do everything at once.",
  help: "It’s okay to ask for help. You could show someone you trust this page or point to one thing you need right now.",
  okay: "I’m glad things feel okay right now. You can save this moment, or come back whenever you need a little support."
};

document.querySelectorAll("[data-nubby-reply]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#nubbyReply").textContent = nubbyReplies[button.dataset.nubbyReply];
  });
});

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

function openModal(title, text, actionLabel = "Try it now") {
  modal.querySelector("h2").textContent = title;
  modal.querySelector("p").textContent = text;
  modal.querySelector(".modal-action").textContent = actionLabel;
  modal.classList.add("open");
}

modal.querySelector(".modal-close").addEventListener("click", () => modal.classList.remove("open"));
modal.querySelector(".modal-action").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.classList.remove("open");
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
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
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
