
const result = document.getElementById("result");
const expression = document.getElementById("expression");
const buttons = document.querySelectorAll(".buttons button");

let currentInput = "";

// Update calculator display
function updateDisplay() {
    result.textContent = currentInput || "0";
}

// Handle button clicks
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            currentInput = "";
            expression.textContent = "";
        } 
        else if (action === "delete") {
            currentInput = currentInput.slice(0, -1);
        } 
        else if (action === "calculate") {
            calculate();
        } 
        else if (value !== undefined) {
            if (currentInput === "Error") {
                currentInput = "";
            }

            currentInput += value;
        }

        updateDisplay();
    });
});

// Calculate the result
function calculate() {
    if (currentInput === "") return;

    try {
        expression.textContent = currentInput + " =";

        const answer = eval(currentInput);

        currentInput = Number.isFinite(answer)
            ? String(answer)
            : "Error";

    } catch (error) {
        currentInput = "Error";
    }
}


