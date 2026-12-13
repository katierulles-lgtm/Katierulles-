const diaryStorageKey = "yourulles-feelings-diary-v1";
const diaryDate = document.querySelector("#diaryDate");
const morningInput = document.querySelector("#morningFeeling");
const eveningInput = document.querySelector("#eveningFeeling");
const morningStatus = document.querySelector("#morningDiaryStatus");
const eveningStatus = document.querySelector("#eveningDiaryStatus");
const historyList = document.querySelector("#diaryHistory");
const historyEmpty = document.querySelector("#diaryHistoryEmpty");
let diaryEntries = {};
let diaryLoadError = false;

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDiaryDate(dateString) {
  return new Date(`${dateString}T12:00:00`).toLocaleDateString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function loadSelectedDay() {
  const entry = diaryEntries[diaryDate.value] || {};
  morningInput.value = entry.morning || "";
  eveningInput.value = entry.evening || "";
  const loadMessage = diaryLoadError ? "We couldn’t load your saved diary from this browser. Saving is disabled so existing data is not overwritten." : "";
  morningStatus.textContent = loadMessage;
  eveningStatus.textContent = loadMessage;
  renderDiaryHistory();
}

function renderDiaryHistory() {
  const savedDays = Object.keys(diaryEntries).sort((a, b) => b.localeCompare(a));
  historyList.replaceChildren();
  historyEmpty.hidden = savedDays.length > 0;

  savedDays.forEach((date) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const entry = diaryEntries[date];
    const parts = [];
    if (entry.morning) parts.push("morning");
    if (entry.evening) parts.push("evening");
    button.type = "button";
    button.textContent = `${formatDiaryDate(date)} · ${parts.join(" & ")}`;
    if (date === diaryDate.value) button.setAttribute("aria-current", "date");
    button.addEventListener("click", () => {
      diaryDate.value = date;
      loadSelectedDay();
    });
    item.appendChild(button);
    historyList.appendChild(item);
  });
}

function saveDiaryEntry(period, input, status) {
  const date = diaryDate.value;
  const updatedEntry = { ...(diaryEntries[date] || {}), [period]: input.value };
  const updatedEntries = { ...diaryEntries };

  if (!updatedEntry.morning && !updatedEntry.evening) {
    delete updatedEntries[date];
  } else {
    updatedEntries[date] = updatedEntry;
  }

  try {
    localStorage.setItem(diaryStorageKey, JSON.stringify(updatedEntries));
    diaryEntries = updatedEntries;
    status.textContent = `${period === "morning" ? "Morning" : "Evening"} entry saved on this device.`;
    renderDiaryHistory();
  } catch {
    status.textContent = "We couldn’t save this entry in your browser. Your text is still here—please copy it before leaving.";
  }
}

diaryDate.value = localDateString(new Date());
try {
  const savedEntries = JSON.parse(localStorage.getItem(diaryStorageKey) || "{}");
  if (!savedEntries || typeof savedEntries !== "object" || Array.isArray(savedEntries)) {
    throw new Error("Saved diary data is not in the expected format.");
  }
  diaryEntries = Object.fromEntries(
    Object.entries(savedEntries)
      .filter(([date, entry]) =>
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        entry &&
        typeof entry === "object" &&
        !Array.isArray(entry) &&
        (entry.morning === undefined || typeof entry.morning === "string") &&
        (entry.evening === undefined || typeof entry.evening === "string")
      )
      .map(([date, entry]) => [date, {
        morning: entry.morning || "",
        evening: entry.evening || ""
      }])
  );
} catch {
  diaryLoadError = true;
  document.querySelectorAll(".diary-entry button").forEach((button) => {
    button.disabled = true;
  });
}

diaryDate.addEventListener("change", loadSelectedDay);
document.querySelector("#morningDiaryForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (diaryLoadError) return;
  saveDiaryEntry("morning", morningInput, morningStatus);
});
document.querySelector("#eveningDiaryForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (diaryLoadError) return;
  saveDiaryEntry("evening", eveningInput, eveningStatus);
});

const header = document.querySelector(".support-header");
const menuButton = header?.querySelector(".menu-button");
if (header && menuButton) {
  menuButton.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
  header.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
      header.classList.remove("menu-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
    });
  });
}

loadSelectedDay();
