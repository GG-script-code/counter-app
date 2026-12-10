"use strict";

const STORAGE_KEY = "counter-value";
const MIN_LIMIT = 0;
const MAX_LIMIT = Number.MAX_SAFE_INTEGER;

let currentValue = 0;
const listeners = [];

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return 0;

    const parsed = JSON.parse(saved);
    const value = parsed && typeof parsed === "object" ? parsed.value : parsed;
    return Number.isSafeInteger(value) && value >= MIN_LIMIT ? value : 0;
  } catch (error) {
    console.warn("Counter: unable to read the saved value. Starting at 0.", error);
    return 0;
  }
}

function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ value: currentValue }));
  } catch (error) {
    console.warn("Counter: unable to save the value in localStorage. The value remains available until the page is closed.", error);
  }
}

function notifyListeners() {
  listeners.forEach((callback) => callback(currentValue));
}

function increment() {
  if (currentValue >= MAX_LIMIT) return false;
  currentValue += 1;
  saveToStorage();
  notifyListeners();
  return true;
}

function decrement() {
  if (currentValue <= MIN_LIMIT) return false;
  currentValue -= 1;
  saveToStorage();
  notifyListeners();
  return true;
}

function resetCounter() {
  currentValue = 0;
  saveToStorage();
  notifyListeners();
}

function subscribe(callback) {
  if (typeof callback === "function") listeners.push(callback);
}

function initializeCounter() {
  currentValue = loadFromStorage();
  notifyListeners();
}

function getValue() {
  return currentValue;
}
