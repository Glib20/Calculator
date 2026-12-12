  const display = document.getElementById("screen");
  const buttons = document.querySelectorAll("button");

  let a = 0;
  let op = "";

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.textContent;

      if (val === "C") {
        display.value = "";
        a = 0;
        op = "";
      } else if (val === "+" || val === "-" || val === "*" || val === "/") {
        a = Number(display.value);
        op = val;
        display.value = "";
      } else if (val === "=") {
        const b = Number(display.value);
        let res = 0;

        switch (op) {
          case "+":
            res = a + b;
            break;
          case "-":
            res = a - b;
            break;
          case "*":
            res = a * b;
            break;
          case "/":
            if (b === 0) {
              display.value = "Error";
              return;
            }
            res = a / b;
            break;
        }

        display.value = res;
      } else if (val === "USD") {
        display.value = "1 USD = 46 UAH";
      } else if (val === "EUR") {
        display.value = "1 EUR = 50 UAH";
      } else if (val === "GBP") {
        display.value = "1 GBP = 60 UAH";
      } else {
        display.value += val;
      }
    });
  });



