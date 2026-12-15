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

function pressOperator(op) {
    firstNumber = Number(currentInput);
    operator = op;
    currentInput = "";
    UupdateDisplay(op);
}

function calculate() {
    let secondNumber = Number(currentInput);
    let result;

    if (operator === "+") {
        result = firstNumber + secondNumber;
    } else if (operator === "-") {
        result = firstNumber - secondNumber;
    }
    else if (operator === "*") {
        result = firstNumber * secondNumber;
    } else if (operator === "/") {
        if (secondNumber === 0) {
            result = "Error";
        } else {
            result = firstNumber / secondNumber;
        }
    }
}

updateDisplay(result);
currentInput = String(result);
operator = null; 

function clearCalculator() {
    currentInput = "";
    firstNumber = null;
    operator = null;
    updateDisplay("");
}