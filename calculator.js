function operate(a, b, op) {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") {
        if (b === 0) {
            showGif();
            return a / b;
        }
        return a / b;
    }
}

const display = document.querySelector(".display");
const buttonNumber = document.querySelectorAll(".number");
const buttonOperator = document.querySelectorAll(".operator");
const buttonCalculate = document.querySelector(".calculate");
const buttonClear = document.querySelector(".clear");

let num1 = "";
let num2 = "";
let operator = null;
let resultDisplayed = false;

buttonNumber.forEach(button => {
    button.addEventListener("click", () => {
        if (resultDisplayed) {
            num1 = button.textContent;
            display.textContent = num1;
            resultDisplayed = false;
        } else if (operator === null) {
            num1 += button.textContent;
            display.textContent = num1;
        } else {
            num2 += button.textContent;
            display.textContent = `${num1} ${operator} ${num2}`;
        }
    });
});

buttonOperator.forEach(button => {
    button.addEventListener("click", () => {
        if (num1 === "") {
            return alert("Please enter a number before the operator!")
        } else if (operator === null) {
            operator = button.textContent;
            display.textContent += ` ${operator} `;
            resultDisplayed = false;
        } else if (operator !== null && num2 === "") {
            operator = button.textContent;
            display.textContent = `${num1} ${operator} `;
        } else {
            const result = Math.round(operate(Number(num1), Number(num2), operator) * 10) / 10;
            num1 = result.toString();
            num2 = "";
            operator = button.textContent;
            display.textContent = `${result} ${operator} `;
        }
    });
});

buttonCalculate.addEventListener("click", () => {
    if (operator === null || num2 === "") {
        return alert("Please enter both numbers and an operator before calculating!")
    } else {
        const result = Math.round(operate(Number(num1), Number(num2), operator) * 10) / 10;
        num1 = result.toString();
        num2 = "";
        operator = null;
        display.textContent = result.toString();
        resultDisplayed = true;
    }
})

buttonClear.addEventListener("click", () => {
    num1 = "";
    num2 = "";
    operator = null;
    display.textContent = "";
    resultDisplayed = false;
})

// I didn't write the code below myself but really wanted to include it so I cheated a bit (shh)!
function showGif() {
    // overlay
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100vw";
    overlay.style.height = "100vh";
    overlay.style.backgroundColor = "rgba(0,0,0,0.5)";
    overlay.style.display = "flex";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    
    // start invisible for fade-in
    overlay.style.opacity = "0";
    overlay.style.transition = "opacity 0.5s ease";

    // GIF
    const gif = document.createElement("img");
    gif.src = "nolimit.gif";
    gif.style.width = "240px";
    gif.style.height = "auto";
    gif.style.objectFit = "contain";
    gif.style.display = "block";

    overlay.appendChild(gif);
    document.body.appendChild(overlay);

    // trigger fade-in
    requestAnimationFrame(() => {
        overlay.style.opacity = "1";
    });

    // fade out after 5 seconds
    setTimeout(() => {
        overlay.style.opacity = "0";

        // remove from DOM after transition
        overlay.addEventListener("transitionend", () => {
            overlay.remove();
        }, { once: true });
    }, 4500);
}