"use strict";

let valueDisplay;
let themeButton;

const THEME_STORAGE_KEY = "counter-theme";

function createElement(tag, className = "", text = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark";
  } catch (error) {
    return "dark";
  }
}

function applyTheme(theme, persist = true) {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "light"));
  themeButton.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
  themeButton.textContent = theme === "dark" ? "Light theme" : "Dark theme";
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      // The selected theme remains active for this page session.
    }
  }
}

function createInterface(container) {
  const section = createElement("section", "counter");
  section.setAttribute("aria-label", "Counter application");

  const title = createElement("h1", "counter__title", "Counter");
  section.append(title);

  themeButton = createElement("button", "theme-toggle", "Light theme");
  themeButton.type = "button";
  themeButton.setAttribute("aria-label", "Switch to light theme");
  themeButton.setAttribute("aria-pressed", "false");
  section.append(themeButton);

  valueDisplay = createElement("div", "counter__value", "0");
  valueDisplay.setAttribute("aria-live", "polite");
  section.append(valueDisplay);

  const controls = createElement("div", "counter__controls");
  const decrementBtn = createElement("button", "btn btn--decrement", "−");
  decrementBtn.type = "button";
  decrementBtn.setAttribute("aria-label", "Decrease value");
  decrementBtn.dataset.action = "decrement";

  const incrementBtn = createElement("button", "btn btn--increment", "+");
  incrementBtn.type = "button";
  incrementBtn.setAttribute("aria-label", "Increase value");
  incrementBtn.dataset.action = "increment";

  const resetBtn = createElement("button", "btn btn--reset", "Reset");
  resetBtn.type = "button";
  resetBtn.setAttribute("aria-label", "Reset counter to zero");
  resetBtn.dataset.action = "reset";

  controls.append(decrementBtn, resetBtn, incrementBtn);
  section.append(controls);
  container.append(section);
  applyTheme(getSavedTheme(), false);
}

function updateDisplay(value) {
  const previous = Number(valueDisplay.textContent);
  valueDisplay.textContent = value;
  valueDisplay.classList.remove("counter__value--increase", "counter__value--decrease", "counter__value--limit");
  if (value !== previous) {
    void valueDisplay.offsetWidth;
    valueDisplay.classList.add(value > previous ? "counter__value--increase" : "counter__value--decrease");
  }
}

function showMinimumFeedback() {
  valueDisplay.classList.remove("counter__value--limit");
  void valueDisplay.offsetWidth;
  valueDisplay.classList.add("counter__value--limit");
}

function connectEvents(actions) {
  const controls = document.querySelector(".counter__controls");
  controls.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");
    if (!button || !controls.contains(button)) return;

    if (button.dataset.action === "increment") actions.onIncrement();
    if (button.dataset.action === "decrement" && !actions.onDecrement()) showMinimumFeedback();
    if (button.dataset.action === "reset") actions.onReset();
  });
  themeButton.addEventListener("click", function () {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
}
