"use strict";

function startApplication() {
  const appContainer = document.querySelector("#app");
  if (!appContainer) return;

  createInterface(appContainer);
  connectEvents({
    onIncrement: increment,
    onDecrement: decrement,
    onReset: resetCounter,
  });
  subscribe(updateDisplay);
  initializeCounter();
}

document.addEventListener("DOMContentLoaded", startApplication);
