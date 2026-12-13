const nubbyGuidance = {
  overwhelmed: "That sounds like a lot. You can pause and choose one small thing: find a quieter place, take a break, or ask someone you trust to stay with you.",
  calm: "If it feels comfortable, relax your hands and let one slow breath out. You can stop anytime. Would quiet, a familiar object, or company feel better?",
  words: "You don’t have to explain everything. You could show someone: “I need quiet,” “I need a break,” or “Please give me more time.”",
  routine: "Let’s make it one step at a time. Pick just one small first step, and it’s okay to pause before the next one.",
  help: "It’s okay to ask for help. You could show someone you trust this page or tell them, “Please stay with me.”",
  okay: "I’m glad this moment feels okay. You can enjoy it as it is, or choose something gentle that feels good to you.",
  sad: "I’m sorry this feels hard. You don’t have to fix the feeling right now. Would you prefer quiet, company, or a familiar comforting thing?",
  worried: "That sounds unsettling. If it helps, notice one thing around you that feels familiar, or reach out to someone you trust.",
  upset: "It’s okay to take space. You could pause the conversation, move somewhere comfortable, or let someone know you need a little time.",
  tired: "Rest counts as taking care of yourself. If you can, lower one demand and choose what would make this moment easier.",
  safety: "I’m glad you told me. I’m an offline guide, so I can’t keep you safe directly. Please contact a trusted person now; if you’re in immediate danger, call your local emergency number."
};

function getNubbyResponse(input) {
  const message = input.toLocaleLowerCase();
  if (/\b(unsafe|not safe|in danger|hurt myself|kill myself|suicid|self harm|hurt someone|abuse)\b/.test(message)) return nubbyGuidance.safety;
  if (/\b(overwhelm|overload|too much|stress|panic)\b/.test(message)) return nubbyGuidance.overwhelmed;
  if (/\b(sad|lonely|cry|miss someone)\b/.test(message)) return nubbyGuidance.sad;
  if (/\b(worried|scared|afraid|anxious|nervous)\b/.test(message)) return nubbyGuidance.worried;
  if (/\b(angry|upset|frustrat|annoyed)\b/.test(message)) return nubbyGuidance.upset;
  if (/\b(tired|exhausted|sleepy)\b/.test(message)) return nubbyGuidance.tired;
  if (/\b(word|talk|communicat|explain)\b/.test(message)) return nubbyGuidance.words;
  if (/\b(routine|first step|what next)\b/.test(message)) return nubbyGuidance.routine;
  if (/\b(help|support)\b/.test(message)) return nubbyGuidance.help;
  if (/\b(okay|good|fine|calm)\b/.test(message)) return nubbyGuidance.okay;
  return "Thanks for telling me. I’m a small offline guide and don’t understand every message. You can choose a prompt below, or ask someone you trust what might help.";
}

document.querySelectorAll("[data-nubby-form]").forEach((form) => {
  const input = form.elements.namedItem("message");
  const response = form.closest(".nubby-content, .nubby-copy").querySelector("[data-nubby-response]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) {
      response.textContent = "Type a little about what would help, or choose one of the prompts.";
      input.focus();
      return;
    }

    response.textContent = getNubbyResponse(message);
    input.value = "";
  });
});

document.querySelectorAll("[data-nubby], [data-nubby-reply]").forEach((button) => {
  button.addEventListener("click", () => {
    const response = button.closest(".nubby-content, .nubby-copy").querySelector("[data-nubby-response]");
    response.textContent = nubbyGuidance[button.dataset.nubby || button.dataset.nubbyReply] || nubbyGuidance.help;
  });
});
