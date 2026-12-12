const nubbyResponses = {
  overwhelmed: "That sounds like a lot. Find a quieter spot if you can, lower one demand, and take one slow breath. You do not have to do everything now.",
  calm: "Let's make this small: relax your hands, soften your shoulders, and breathe out slowly. Stop if any step feels uncomfortable.",
  words: "Try pointing, typing, or choosing: “I need quiet,” “I need a break,” or “I need help.” You do not need to explain everything.",
  routine: "Choose one routine and do one first step. For example, wash hands, gather supplies, or put on comfortable clothes."
};

document.querySelectorAll("[data-nubby]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector("#nubbyResponse").textContent = nubbyResponses[button.dataset.nubby];
  });
});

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
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-feeling]").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    const feeling = button.dataset.feeling;
    document.querySelector("#feelingResponse").textContent =
      feeling === "I don't know how I feel"
        ? "That is okay. You can stay here without choosing an explanation."
        : `You selected “${feeling}.” Thank you for checking in.`;
  });
});

const menuButton = document.querySelector(".menu-button");
const header = document.querySelector(".support-header");
menuButton.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
