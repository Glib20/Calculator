const screen = document.getElementById("screen");
const keys = document.querySelector(".keys");

let a = Number(localStorage.getItem("a")) || 0;
let op = localStorage.getItem("op") || "";
let clearNext = true;

screen.value = localStorage.getItem("screen") || "";

function setScreen(val) {
  screen.value = val;
  localStorage.setItem("screen", val);
}

keys.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  if (btn.dataset.num !== undefined) {
    setScreen(clearNext ? btn.dataset.num : screen.value + btn.dataset.num);
    clearNext = false;
  }

  if (btn.dataset.op !== undefined) {
    a = Number(screen.value);
    op = btn.dataset.op;
    localStorage.setItem("a", a);
    localStorage.setItem("op", op);
    clearNext = true;
  }

  if (btn.dataset.cur !== undefined) {
    switch (btn.dataset.cur) {
      case "usd":
        setScreen("1 USD = 46 UAH");
        break;
      case "eur":
        setScreen("1 EUR = 50 UAH");
        break;
      case "gbp":
        setScreen("1 GBP = 60 UAH");
        break;
    }
    clearNext = true;
  }
  if (btn.dataset.action === "eq") {
    const b = Number(screen.value);
    let res = b;

    switch (op) {
      case "+": res = a + b; break;
      case "-": res = a - b; break;
      case "*": res = a * b; break;
      case "/":
        if (b === 0) {
          setScreen("Помилка");
          clearNext = true;
          return;
        }
        res = a / b;
        break;
    }

    setScreen(res);
    a = 0;
    op = "";
    localStorage.removeItem("a");
    localStorage.removeItem("op");
    clearNext = true;
  }

  if (btn.dataset.action === "clear") {
    a = 0;
    op = "";
    clearNext = true;
    setScreen("");
    localStorage.removeItem("a");
    localStorage.removeItem("op");
  }
});
