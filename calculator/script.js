let currentInput = "";
let firstNumber = null;
let operator = null;

function updateDisplay(value) {
    document.getElementById("display").value = value;
}

function pressNumber(number) {
    currentInput = currentInput + number;
    updateDisplay(currentInput);
}