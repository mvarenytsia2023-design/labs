
const matrixButton = document.getElementById("matrixButton");
const progressionButton = document.getElementById("progressionButton");
const calculatorButton = document.getElementById("calculatorButton");

const matrixResult = document.getElementById("matrixResult");
const progressionResult = document.getElementById("progressionResult");
const calculatorResult = document.getElementById("calculatorResult");

function readPositiveInteger(message) {
    const value = prompt(message);

    if (value === null || value.trim() === "") {
        return null;
    }

    const number = Number(value);

    if (!Number.isInteger(number) || number < 1 || number > 50) {
        alert("Введіть ціле число від 1 до 50.");
        return null;
    }

    return number;
}

function createMatrix() {
    console.log("ЗАВДАННЯ 1. ШАХОВА МАТРИЦЯ");

    const size = readPositiveInteger("Введіть розмір матриці:");

    if (size === null) return;

    matrixResult.replaceChildren();

    const table = document.createElement("div");
    table.className = "matrix";

    for (let row = 0; row < size; row++) {
        const rowElement = document.createElement("div");
        rowElement.className = "matrix-row";

        const currentRow = [];

        for (let column = 0; column < size; column++) {
            const value = (row + column) % 2 === 0 ? 1 : 0;

            currentRow.push(value);

            const cell = document.createElement("span");
            cell.className = value === 1 ? "matrix-cell one" : "matrix-cell";
            cell.textContent = value;

            rowElement.appendChild(cell);
        }

        console.log(currentRow.join(" "));
        table.appendChild(rowElement);
    }

    matrixResult.appendChild(table);

    console.log("Матрицю успішно створено.");
}

function calculateProgression() {
    console.log("ЗАВДАННЯ 2. ГЕОМЕТРИЧНА ПРОГРЕСІЯ");

    const firstInput = prompt("Введіть перший елемент прогресії:");
    if (firstInput === null || firstInput.trim() === "") return;

    const ratioInput = prompt("Введіть знаменник прогресії:");
    if (ratioInput === null || ratioInput.trim() === "") return;

    const first = Number(firstInput);
    const ratio = Number(ratioInput);

    if (!Number.isFinite(first) || !Number.isFinite(ratio)) {
        alert("Введіть правильні числові значення.");
        return;
    }

    const count = readPositiveInteger("Введіть кількість членів прогресії:");
    if (count === null) return;

    let sum = 0;
    let term = first;

    const sequence = [];

    for (let i = 0; i < count; i++) {
        sequence.push(Number(term.toFixed(6)));
        sum += term;
        term *= ratio;
    }

    const roundedSum = Number(sum.toFixed(6));

    console.log("Члени прогресії:", sequence);
    console.log("Сума прогресії:", roundedSum);

    progressionResult.replaceChildren();

    const title = document.createElement("p");
    title.textContent = "Члени геометричної прогресії:";

    const list = document.createElement("ol");

    sequence.forEach(value => {
        const item = document.createElement("li");
        item.textContent = value;
        list.appendChild(item);
    });

    const result = document.createElement("p");
    result.textContent = "Сума прогресії: " + roundedSum;

    progressionResult.appendChild(title);
    progressionResult.appendChild(list);
    progressionResult.appendChild(result);
}

function runCalculator() {
    console.log("ЗАВДАННЯ 3. КАЛЬКУЛЯТОР");

    calculatorResult.replaceChildren();

    const title = document.createElement("p");
    title.textContent = "Історія обчислень:";

    calculatorResult.appendChild(title);

    while (true) {
        const operationInput = prompt(
            "Введіть операцію (+, -, *, /, %) або end для завершення:"
        );

        if (operationInput === null) break;

        const operation = operationInput.trim().toLowerCase();

        if (operation === "end") break;

        if (!["+", "-", "*", "/", "%"].includes(operation)) {
            alert("Невідома операція.");
            continue;
        }

        const firstInput = prompt("Введіть перше число:");
        if (firstInput === null || firstInput.trim() === "") continue;

        const secondInput = prompt("Введіть друге число:");
        if (secondInput === null || secondInput.trim() === "") continue;

        const first = Number(firstInput);
        const second = Number(secondInput);

        if (!Number.isFinite(first) || !Number.isFinite(second)) {
            alert("Введіть правильні числа.");
            continue;
        }

        if ((operation === "/" || operation === "%") && second === 0) {
            alert("Ділити на нуль не можна.");
            continue;
        }

        let result;

        switch (operation) {
            case "+":
                result = first + second;
                break;
            case "-":
                result = first - second;
                break;
            case "*":
                result = first * second;
                break;
            case "/":
                result = first / second;
                break;
            case "%":
                result = first % second;
                break;
            default:
                continue;
        }

        const calculation = first + " " + operation + " " + second + " = " + result;

        console.log(calculation);

        const item = document.createElement("p");
        item.className = "calculation";
        item.textContent = calculation;

        calculatorResult.appendChild(item);

        alert("Результат: " + result);
    }

    console.log("Роботу калькулятора завершено.");

    const finish = document.createElement("p");
    finish.className = "result-value";
    finish.textContent = "Роботу калькулятора завершено.";

    calculatorResult.appendChild(finish);
}

matrixButton.addEventListener("click", createMatrix);
progressionButton.addEventListener("click", calculateProgression);
calculatorButton.addEventListener("click", runCalculator);

console.log("Лабораторна робота №10 завантажена.");
console.log("Усі три завдання готові до виконання.");
