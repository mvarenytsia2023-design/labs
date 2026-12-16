"use strict";

console.log("ЛАБОРАТОРНА РОБОТА №9");
console.log("Ініціалізація змінних. Робота з JavaScript");
console.log("Варениця Марʼян, група ІП-41");

console.log("\nЗАВДАННЯ 1. ОГОЛОШЕННЯ ЗМІННИХ");

function testHoisting() {
console.log("Перевірка var:");

console.log(a);
var a = 10;
console.log(a);

console.log("Перевірка let:");

try {
    console.log(b);
} catch (error) {
    console.log("Помилка:", error.name);
}

let b = 20;
console.log(b);

console.log("Перевірка const:");

try {
    console.log(c);
} catch (error) {
    console.log("Помилка:", error.name);
}

const c = 30;
console.log(c);
}

testHoisting();

console.log("\nЗАВДАННЯ 2. ОБЛАСТІ ВИДИМОСТІ");

function testScope() {
if (true) {
var x = 5;
let y = 10;
const z = 15;
}

console.log("Змінна x:", x);

try {
    console.log("Змінна y:", y);
} catch (error) {
    console.log("Змінна y недоступна:", error.name);
}

try {
    console.log("Змінна z:", z);
} catch (error) {
    console.log("Змінна z недоступна:", error.name);
}
}

testScope();

console.log("\nЗАВДАННЯ 3. ПРИВЕДЕННЯ ТИПІВ");

console.log('5 + "5" =', 5 + "5");
console.log('"5" - 2 =', "5" - 2);
console.log("true + false =", true + false);
console.log("null + 1 =", null + 1);
console.log("undefined + 1 =", undefined + 1);
console.log("0 == false =", 0 == false);
console.log("0 === false =", 0 === false);

console.log("\nЗАВДАННЯ 4. РОБОТА З ОБ'ЄКТАМИ");

const person = {
name: "John",
age: 30
};

person.age = 31;
person.city = "New York";

console.log("Змінений об'єкт:", person);

try {
person = {
name: "Alice",
age: 25
};
} catch (error) {
console.log("Повторне присвоєння об'єкта:", error.name);
}

Object.freeze(person);

console.log("Об'єкт заморожений:", Object.isFrozen(person));

try {
person.age = 40;
} catch (error) {
console.log("Зміна віку:", error.name);
}

try {
person.country = "Ukraine";
} catch (error) {
console.log("Додавання властивості:", error.name);
}

console.log("Об'єкт після Object.freeze():", person);

console.log("\nЗАВДАННЯ 5. ВИЗНАЧЕННЯ ТИПУ ДАНИХ");

function checkType(value) {
return typeof value;
}

console.log(checkType(10));
console.log(checkType("Hello"));
console.log(checkType(null));

console.log("\nУСІ П'ЯТЬ ЗАВДАНЬ ВИКОНАНО!");