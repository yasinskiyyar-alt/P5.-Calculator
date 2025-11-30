const display = document.querySelector('.display');

let firstOperand = null;
let secondOperand = null;
let currentOperator = null;
let shouldResetDisplay = false;

function appendNumber(num) {
  if (display.textContent === "0" || shouldResetDisplay) {
    display.textContent = num;
    shouldResetDisplay = false;
  } else {
    display.textContent += num;
  }
}

function appendDot() {
  if (shouldResetDisplay) {
    display.textContent = "0.";
    shouldResetDisplay = false;
    return;
  }
  if (!display.textContent.includes(".")) {
    display.textContent += ".";
  }
}

function setOperator(operator) {
  if (currentOperator !== null) {
    calculate();
  }
  firstOperand = parseFloat(display.textContent);
  currentOperator = operator;
  shouldResetDisplay = true;
}

function calculate() {
  if (currentOperator === null || shouldResetDisplay) return;

  secondOperand = parseFloat(display.textContent);

  let result;

  switch (currentOperator) {
    case "+":
      result = firstOperand + secondOperand;
      break;
    case "-":
      result = firstOperand - secondOperand;
      break;
    case "×":
      result = firstOperand * secondOperand;
      break;
    case "÷":
      result = secondOperand === 0 ? "Error" : firstOperand / secondOperand;
      break;
  }

  display.textContent = result;
  firstOperand = result;
  currentOperator = null;
  shouldResetDisplay = true;
}

function clearAll() {
  display.textContent = "0";
  firstOperand = null;
  secondOperand = null;
  currentOperator = null;
  shouldResetDisplay = false;
}

// ==================
// ОБРОБНИКИ ПОДІЙ
// ==================
document.querySelectorAll("[data-number]").forEach(btn =>
  btn.addEventListener("click", () => appendNumber(btn.textContent))
);

document.querySelector("[data-dot]").addEventListener("click", appendDot);

document.querySelectorAll("[data-operator]").forEach(btn =>
  btn.addEventListener("click", () => setOperator(btn.textContent))
);

document.querySelector("[data-equals]").addEventListener("click", calculate);

document.querySelector("[data-clear]").addEventListener("click", clearAll);
