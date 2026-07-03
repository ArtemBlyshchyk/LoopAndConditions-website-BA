// ==========================================
// JavaScript Tasks Playground
// Part 1
// ==========================================

// ==========================================
// SEARCH
// ==========================================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {
  const value = this.value.toLowerCase();

  const cards = document.querySelectorAll(".task-card");

  cards.forEach((card) => {
    const title = card.querySelector("h3").textContent.toLowerCase();

    if (title.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// ==========================================
// FILTERS
// ==========================================

const filters = document.querySelectorAll(".filter");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");

    const filter = button.dataset.filter;

    const cards = document.querySelectorAll(".task-card");

    cards.forEach((card) => {
      if (filter === "all") {
        card.style.display = "block";

        return;
      }

      if (card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ==========================================
// AGE CHECKER
// ==========================================

function checkAge() {
  const age = Number(document.getElementById("ageInput").value);

  const result = document.getElementById("ageResult");

  if (isNaN(age) || age < 0) {
    result.innerHTML = "❌ Incorrect age";

    return;
  }

  if (age <= 11) {
    result.innerHTML = "👶 Child";
  } else if (age <= 17) {
    result.innerHTML = "🧒 Teenager";
  } else if (age <= 59) {
    result.innerHTML = "🧑 Adult";
  } else {
    result.innerHTML = "👴 Pensioner";
  }
}

// ==========================================
// KEYBOARD SYMBOL
// ==========================================

function showSymbol() {
  const symbols = [")", "!", "@", "#", "$", "%", "^", "&", "*", "("];

  const number = Number(document.getElementById("symbolInput").value);

  const result = document.getElementById("symbolResult");

  if (number >= 0 && number <= 9) {
    result.innerHTML = `✔ Symbol: <b>${symbols[number]}</b>`;
  } else {
    result.innerHTML = "❌ Enter number from 0 to 9";
  }
}

// ==========================================
// RANGE SUM
// ==========================================

function sumRange() {
  const start = Number(document.getElementById("startRange").value);

  const end = Number(document.getElementById("endRange").value);

  const result = document.getElementById("sumResult");

  if (isNaN(start) || isNaN(end)) {
    result.innerHTML = "❌ Enter numbers";

    return;
  }

  if (start > end) {
    result.innerHTML = "❌ Start must be smaller than End";

    return;
  }

  let sum = 0;

  for (let i = start; i <= end; i++) {
    sum += i;
  }

  result.innerHTML = `✔ Sum = <b>${sum}</b>`;
}

// ==========================================
// GREATEST COMMON DIVISOR
// ==========================================

function findGCD() {
  let a = Number(document.getElementById("gcd1").value);

  let b = Number(document.getElementById("gcd2").value);

  const result = document.getElementById("gcdResult");

  if (isNaN(a) || isNaN(b)) {
    result.innerHTML = "❌ Enter numbers";

    return;
  }

  let first = a;

  let second = b;

  while (b !== 0) {
    let temp = b;

    b = a % b;

    a = temp;
  }

  result.innerHTML = `✔ GCD(${first}, ${second}) = <b>${a}</b>`;
}

// ==========================================
// DIVISORS
// ==========================================

function findDivisors() {
  const number = Number(document.getElementById("divisorInput").value);

  const result = document.getElementById("divisorResult");

  if (isNaN(number) || number <= 0) {
    result.innerHTML = "❌ Enter positive number";

    return;
  }

  let divisors = [];

  for (let i = 1; i <= number; i++) {
    if (number % i === 0) {
      divisors.push(i);
    }
  }

  result.innerHTML = `
        ✔ Divisors:
        <br><br>
        ${divisors.join(", ")}
    `;
}

//===============================NORMAL===========================================
// ==========================================
// DAYS OF WEEK
// ==========================================

const days = [
  "Monday",

  "Tuesday",

  "Wednesday",

  "Thursday",

  "Friday",

  "Saturday",

  "Sunday",
];

let currentDay = 0;

function nextDay() {
  const result = document.getElementById("dayResult");

  result.innerHTML = days[currentDay];

  currentDay++;

  if (currentDay >= days.length) {
    currentDay = 0;
  }
}

// ==========================================
// PALINDROME
// ==========================================
function checkPalindrome() {
  const input = document.getElementById("palindromeInput").value.trim();

  const result = document.getElementById("palindromeResult");

  if (!/^\d{5}$/.test(input)) {
    result.innerHTML = "❌ Enter exactly a five-digit number.";

    return;
  }

  const reversed = input.split("").reverse().join("");

  if (input === reversed) {
    result.innerHTML = `✅ <b>${input}</b> is a palindrome`;
  } else {
    result.innerHTML = `❌ <b>${input}</b> is not a palindrome`;
  }
}

// ==========================================
// DISCOUNT CALCULATOR
// ==========================================
function calculateDiscount() {
  const sum = Number(document.getElementById("purchaseInput").value);

  const result = document.getElementById("discountResult");

  if (isNaN(sum) || sum <= 0) {
    result.innerHTML = "❌ Enter a valid purchase amount.";

    return;
  }

  let discount = 0;

  if (sum >= 500) {
    discount = 7;
  } else if (sum >= 300) {
    discount = 5;
  } else if (sum >= 200) {
    discount = 3;
  }

  const finalPrice = sum - (sum * discount) / 100;

  result.innerHTML = `
        Discount: <b>${discount}%</b><br>
        Total: <b>${finalPrice.toFixed(2)} UAH</b>
    `;
}

// ==========================================
// STATISTICS
// ==========================================
function calculateStatistics() {
  const input = document.getElementById("statsInput").value.trim();

  const result = document.getElementById("statsResult");

  const numbers = input.split(/\s+/).map(Number);

  if (numbers.length !== 10 || numbers.some(isNaN)) {
    result.innerHTML = "❌ Enter exactly 10 numbers separated by spaces.";

    return;
  }

  let positive = 0;
  let negative = 0;
  let zero = 0;
  let even = 0;
  let odd = 0;

  numbers.forEach((num) => {
    if (num > 0) positive++;
    else if (num < 0) negative++;
    else zero++;

    if (num % 2 === 0) even++;
    else odd++;
  });

  result.innerHTML = `
        ✅ Positive: ${positive}<br>
        Negative: ${negative}<br>
        Zero: ${zero}<br>
        Even: ${even}<br>
        Odd: ${odd}
    `;
}

//===============================MAXIMUM===========================================
// ==========================================
// GUESS THE NUMBER
// ==========================================
// ====================================
// GUESS THE NUMBER
// ====================================

let min;
let max;
let guess;
let gameStarted = false;

function startGuessGame() {
  min = 0;
  max = 100;

  gameStarted = true;

  document.getElementById("guessResult").innerHTML = "";

  updateGuess();
}

function updateGuess() {
  if (min > max) {
    document.getElementById("guessText").innerHTML =
      "❌ Something went wrong. Please press Reset.";

    gameStarted = false;

    return;
  }

  guess = Math.floor((min + max) / 2);

  document.getElementById("guessText").innerHTML =
    `🤔 Is your number <b>${guess}</b>?`;
}

function guessHigher() {
  if (!gameStarted) return;

  min = guess + 1;

  updateGuess();
}

function guessLower() {
  if (!gameStarted) return;

  max = guess - 1;

  updateGuess();
}

function guessEqual() {
  if (!gameStarted) return;

  document.getElementById("guessResult").innerHTML =
    `🎉 I guessed it! Your number is <b>${guess}</b>.`;

  gameStarted = false;
}

function resetGuessGame() {
  gameStarted = false;

  min = 0;
  max = 100;
  guess = 50;

  document.getElementById("guessText").innerHTML = "";

  document.getElementById("guessResult").innerHTML =
    "Game has been reset. Press Start Game.";
}

// ==========================================
// MULTIPLICATION TABLE
// ==========================================
function generateTable() {
  let html = "<table>";

  html += "<tr><th>x</th>";

  for (let i = 1; i <= 10; i++) {
    html += `<th>${i}</th>`;
  }

  html += "</tr>";

  for (let i = 2; i <= 9; i++) {
    html += `<tr><th>${i}</th>`;

    for (let j = 1; j <= 10; j++) {
      html += `<td>${i * j}</td>`;
    }

    html += "</tr>";
  }

  html += "</table>";

  document.getElementById("tableResult").innerHTML = html;
}

// ==========================================
// NEXT DATE
// ==========================================

function nextDate() {
  let day = Number(document.getElementById("day").value);

  let month = Number(document.getElementById("month").value);

  let year = Number(document.getElementById("year").value);

  const result = document.getElementById("dateResult");

  if (
    isNaN(day) ||
    isNaN(month) ||
    isNaN(year) ||
    day <= 0 ||
    month <= 0 ||
    month > 12
  ) {
    result.innerHTML = "❌ Invalid date.";

    return;
  }

  const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

  const daysInMonth = [
    31,

    leap ? 29 : 28,

    31,

    30,

    31,

    30,

    31,

    31,

    30,

    31,

    30,

    31,
  ];

  if (day > daysInMonth[month - 1]) {
    result.innerHTML = "❌ Invalid day.";

    return;
  }

  day++;

  if (day > daysInMonth[month - 1]) {
    day = 1;

    month++;

    if (month > 12) {
      month = 1;

      year++;
    }
  }

  result.innerHTML = `📅 ${day}.${month}.${year}`;
}
