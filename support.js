document.querySelectorAll("[data-help]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#helpResponse").textContent = button.dataset.help;
  });
});

document.querySelectorAll("[data-calm]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#calmResponse").textContent = button.dataset.calm;
  });
});

document.querySelectorAll("[data-feeling]").forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("selected")));
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-feeling]").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    document.querySelectorAll("[data-feeling]").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    const feeling = button.dataset.feeling;
    document.querySelector("#feelingResponse").textContent =
      feeling === "I don't know how I feel"
        ? "That is okay. You can stay here without choosing an explanation."
        : `You selected “${feeling}.” Thank you for checking in.`;
  });
});

const communicationStatus = document.querySelector("#communicationStatus");
document.querySelectorAll(".communication-grid button").forEach((button) => {
  button.type = "button";
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", async () => {
    const message = button.textContent.trim();
    document.querySelectorAll(".communication-grid button").forEach((card) => {
      const selected = card === button;
      card.classList.toggle("selected", selected);
      card.setAttribute("aria-pressed", String(selected));
    });

    try {
      await navigator.clipboard.writeText(message);
      communicationStatus.textContent = `“${message}” copied. You can paste it into a message or show this card.`;
    } catch {
      communicationStatus.textContent = `Your card is ready to show: “${message}”`;
    }
  });
});

const routineStorageKey = "yourulles-daily-routines";
const routineCheckboxes = [...document.querySelectorAll(".routine-grid input[type='checkbox']")];
const routineStatus = document.querySelector("#routineStatus");
try {
  const savedRoutines = JSON.parse(localStorage.getItem(routineStorageKey) || "[]");
  routineCheckboxes.forEach((checkbox, index) => {
    checkbox.checked = savedRoutines[index] === true;
  });
} catch {
  routineStatus.textContent = "We couldn’t load your saved routine on this device.";
}

routineCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    try {
      localStorage.setItem(routineStorageKey, JSON.stringify(routineCheckboxes.map((item) => item.checked)));
      const remaining = routineCheckboxes.filter((item) => !item.checked).length;
      routineStatus.textContent = remaining
        ? `Saved on this device. ${remaining} ${remaining === 1 ? "step" : "steps"} left.`
        : "Saved on this device. You’ve checked off every step.";
    } catch {
      routineStatus.textContent = "Your step changed, but we couldn’t save it on this device.";
    }
  });
});

const menuButton = document.querySelector(".menu-button");
const header = document.querySelector(".support-header");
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
