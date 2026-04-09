// 1. Запитай у користувача його вік і визначи, ким він є: дитиною (0-11), підлітком (12-17), дорослим (18_59) або пенсіонером (60 ...), передбач можливість введення невірних даних.
let age = Number(prompt("Введіть ваш вік:"));

if (isNaN(age) || age < 0) {
  console.log("Невірні дані");
} else if (age <= 11) {
  console.log("Дитина");
} else if (age <= 17) {
  console.log("Підліток");
} else if (age <= 59) {
  console.log("Дорослий");
} else {
  console.log("Пенсіонер");
}

// 2. Запитай у користувача число від 0 до 9 і виведи йому спецсимвол, який розташований на цій клавіші (1 !, 2 @, 3 # і т. д).
let num = prompt("Введіть число від 0 до 9:");

let symbols = {
  0: ")",
  1: "!",
  2: "@",
  3: "#",
  4: "$",
  5: "%",
  6: "^",
  7: "&",
  8: "*",
  9: "(",
};

if (num in symbols) {
  console.log(symbols[num]);
} else {
  console.log("Невірне число");
}

// 3. Підрахуй суму всіх чисел в заданому користувачем діапазоні.
let start = Number(prompt("Початок діапазону:"));
let end = Number(prompt("Кінець діапазону:"));

let sum = 0;

for (let i = start; i <= end; i++) {
  sum += i;
}

console.log("Сума:", sum);

// 4. Запитай у користувача 2 числа і знайди найбільший спільний дільник.
let a = Number(prompt("Перше число:"));
let b = Number(prompt("Друге число:"));

while (b !== 0) {
  let temp = b;
  b = a % b;
  a = temp;
}

console.log("НСД:", a);

// 5. Запитай у користувача число і виведи всі дільники цього числа.
let numUser = Number(prompt("Введіть число:"));

for (let i = 1; i <= numUser; i++) {
  if (numUser % i === 0) {
    console.log(i);
  }
}

// 6. Запитай у користувача п’ятирозрядне число і визначи, чи є воно паліндромом.
let numberInput = prompt("Введіть п'ятирозрядне число:");

if (numberInput.length !== 5 || isNaN(numberInput)) {
  console.log("Невірне число");
} else {
  let reversed = numberInput.split("").reverse().join("");
  console.log(numberInput === reversed ? "Паліндром" : "Не паліндром");
}

// 7.Запитай у користувача суму покупки і виведи суму до оплати зі знижкою:
// від 200 до 300 - знижка буде 3%;
// від 300 до 500 - 5%;
// від 500 і вище - 7%.
let amount = Number(prompt("Сума покупки:"));
let discount = 0;

if (amount >= 200 && amount < 300) {
  discount = 0.03;
} else if (amount >= 300 && amount < 500) {
  discount = 0.05;
} else if (amount >= 500) {
  discount = 0.07;
}

let finalPrice = amount - amount * discount;

console.log("До оплати:", finalPrice);

// 8. Запитай у користувача 10 чисел і порахуй, скільки він ввів додатніх, від’ємних і нулів. При цьому також порахуй, скільки з них парних і непарних. Виведи статистику на екран. Враховуй, що достатньо однієї змінної (не 10) для введення чисел користувачем.
let positive = 0;
let negative = 0;
let zeros = 0;
let even = 0;
let odd = 0;

for (let i = 0; i < 10; i++) {
  let num = Number(prompt("Введіть число:"));

  if (num > 0) positive++;
  else if (num < 0) negative++;
  else zeros++;

  if (num % 2 === 0) even++;
  else odd++;
}

console.log("Додатні:", positive);
console.log("Від'ємні:", negative);
console.log("Нулі:", zeros);
console.log("Парні:", even);
console.log("Непарні:", odd);

// 9. Зацикли відображення днів тижня таким чином: «День тижня. Хочеш побачити наступний день? » і так до тих пір, поки користувач натискає OK.

let days = [
  "Понеділок",
  "Вівторок",
  "Середа",
  "Четвер",
  "П'ятниця",
  "Субота",
  "Неділя",
];
let index = 0;

while (confirm(days[index] + ". Хочеш побачити наступний день?")) {
  index = (index + 1) % 7;
}
