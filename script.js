// const display = document.getElementById("screen");
// const buttons = document.querySelectorAll("button");

// let a = 0;
// let op = "";

// buttons.forEach((btn) => {
//   btn.addEventListener("click", () => {
//     const val = btn.textContent;

//     if (val === "C") {
//       display.value = "";
//       a = 0;
//       op = "";
//     } else if (val === "+" || val === "-" || val === "*" || val === "/") {
//       a = Number(display.value);
//       op = val;
//       display.value = "";
//     } else if (val === "=") {
//       const b = Number(display.value);
//       let res = 0;

//       switch (op) {
//         case "+":
//           res = a + b;
//           break;
//         case "-":
//           res = a - b;
//           break;
//         case "*":
//           res = a * b;
//           break;
//         case "/":
//           if (b === 0) {
//             display.value = "Error";
//             return;
//           }
//           res = a / b;
//           break;
//       }

//       display.value = res;
//     } else if (val === "USD") {
//       display.value = "1 USD = 46 UAH";
//     } else if (val === "EUR") {
//       display.value = "1 EUR = 50 UAH";
//     } else if (val === "GBP") {
//       display.value = "1 GBP = 60 UAH";
//     } else {
//       display.value += val;
//     }
//   });
// });


const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      display.value = "";
    }

    else if (value === "=") {
      try {
        display.value = eval(display.value);
      }
      catch {
        display.value = "Error";
      }
    }

    else if(value === "$"){
      convert("USD");
    }

    else if(value === "€"){
      convert("EUR");
    }

    else {
      display.value += value;
    }
  });
});

function convert(cure){
  const nachinka = display.value;

 fetch("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json")
  .then(response => response.json())
  .then(json => {
    const rate = json.find(item => item.cc === cure).rate;

    const result = nachinka / rate;

    display.value = result;
  })
}

