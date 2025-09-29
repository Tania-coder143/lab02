// utilities.js

// 1. Welcome message function (no return)
export function welcomeMessage(firstName, lastName, course) {
  console.log(`Welcome ${firstName} ${lastName} to the course: ${course}`);
}

// 2. Unit conversion: convert hours to minutes (returns number)
export function hoursToMinutes(hours) {
  return hours * 60;
}

// 3. Math operation: factorial of a number (returns number)
export function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

// 4. Advanced function: check if string is palindrome (returns boolean)
export function isPalindrome(str) {
  const normalized = str.toLowerCase().replace(/[\W_]/g, "");
  return normalized === normalized.split("").reverse().join("");
}
