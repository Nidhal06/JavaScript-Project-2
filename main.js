const results = document.getElementById("results");

/* ====== STRING MANIPULATION FUNCTIONS ====== */
function reverseString(str) {
  return str.split("").reverse().join("");
}

function countCharacters(str) {
  return str.length;
}

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

/* ====== ARRAY FUNCTIONS ====== */
function findMaximum(arr) {
  return arr.length ? Math.max(...arr) : undefined;
}

function findMinimum(arr) {
  return arr.length ? Math.min(...arr) : undefined;
}

function sumOfArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

function filterArray(arr, condition) {
  return arr.filter(condition);
}

/* ====== MATHEMATICAL FUNCTIONS ====== */
function factorial(n) {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function isPrime(num) {
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

function fibonacciSequence(terms) {
  if (terms <= 0) return [];
  if (terms === 1) return [0];
  const sequence = [0, 1];
  for (let i = 2; i < terms; i++)
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  return sequence;
}

/* ====== DISPLAY RESULTS ====== */
function createCard(title, lines) {
  const card = document.createElement("div");
  card.classList.add("card");

  const h2 = document.createElement("h2");
  h2.textContent = title;
  card.appendChild(h2);

  lines.forEach((line) => {
    const p = document.createElement("p");
    p.classList.add("result-line");
    p.innerHTML = line;
    card.appendChild(p);
  });

  results.appendChild(card);
}

// STRING MANIPULATION
createCard("String Manipulation", [
  `Reverse 'hello': <span class="highlight">${reverseString("hello")}</span>`,
  `Count 'JavaScript': <span class="highlight">${countCharacters(
    "JavaScript"
  )}</span>`,
  `Capitalize 'hello world from javascript': <span class="highlight">${capitalizeWords(
    "hello world from javascript"
  )}</span>`,
]);

// ARRAY FUNCTIONS
const numbers = [5, 2, 8, 1, 9, 3];
createCard("Array Functions", [
  `Array: <span class="highlight">${numbers}</span>`,
  `Maximum: <span class="highlight">${findMaximum(numbers)}</span>`,
  `Minimum: <span class="highlight">${findMinimum(numbers)}</span>`,
  `Sum: <span class="highlight">${sumOfArray(numbers)}</span>`,
  `Filter (numbers > 5): <span class="highlight">${filterArray(
    numbers,
    (n) => n > 5
  )}</span>`,
]);

// MATHEMATICAL FUNCTIONS
createCard("Mathematical Functions", [
  `Factorial of 5: <span class="highlight">${factorial(5)}</span>`,
  `Is 17 prime?: <span class="highlight">${isPrime(17)}</span>`,
  `Is 20 prime?: <span class="highlight">${isPrime(20)}</span>`,
  `Fibonacci sequence (10 terms): <span class="highlight">${fibonacciSequence(
    10
  )}</span>`,
]);
