// index.js
import { welcomeMessage, hoursToMinutes, factorial, isPalindrome } from "./utilities.js";

console.log("Starting program...");

// Using your requested names

welcomeMessage("Supan", "Kaur", "JavaScript Frameworks");
welcomeMessage("Tania", "Kadyan", "JavaScript Frameworks");
welcomeMessage("Aditya", "Thakur", "JavaScript Frameworks");

// Some example function calls:
const hrs = 4;
console.log(`${hrs} hours = ${hoursToMinutes(hrs)} minutes`);

const num = 6;
console.log(`Factorial of ${num} is ${factorial(num)}`);

const word = "Racecar";
console.log(`Is "${word}" a palindrome? ${isPalindrome(word)}`);
