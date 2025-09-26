const display = document.getElementById("display");
const themeBtn = document.getElementById("themeBtn");

function append(value) {
  if (display.innerText === "0" && value !== ".") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function clearDisplay() {
  display.innerText = "0";
}

function toggleSign() {
  if (display.innerText.startsWith("-")) {
    display.innerText = display.innerText.slice(1);
  } else if (display.innerText !== "0") {
    display.innerText = "-" + display.innerText;
  }
}

function calculate() {
  try {
    display.innerText = eval(display.innerText.replace(/÷/g, "/").replace(/×/g, "*").replace(/%/g, "/100"));
  } catch {
    display.innerText = "Error";
  }
}

// Theme toggle
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
});
