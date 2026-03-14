let currentDisplay = "";

const display = document.getElementById("display");

function updateDisplay() {
  display.value = currentDisplay;
}

function appendValue(value) {
  currentDisplay += value;
  updateDisplay();
}

function clearDisplay() {
  currentDisplay = "";
  updateDisplay();
}

function deleteLast() {
  currentDisplay = currentDisplay.slice(0, -1);
  updateDisplay();
}

function calculate() {
  try {
    currentDisplay = eval(currentDisplay).toString();
    updateDisplay();
  } catch {
    display.value = "Error";
    currentDisplay = "";
  }
}

function square() {
  try {
    currentDisplay = (eval(currentDisplay) ** 2).toString();
    updateDisplay();
  } catch {
    display.value = "Error";
    currentDisplay = "";
  }
}