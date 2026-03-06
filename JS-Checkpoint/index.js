/**String Manipulation functions
 * This function takes a string and returns the reversed version
 */

// Reverse Strings
function reverseString(str) {
  return str.split(" ").reverse().join(" ");
}

/** Count Characters
 * This function counts the number of characters in a string.
 */

function countCharacter(str) {
  return str.length;
}

/** Capitalize Words
 * This function capitalizes the first letter of each word in a sentence.
 */

function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Find Maximum and Minimum in an Array

function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

// Filter Array Based on a Condition
function filterArray(arr, condition) {
  return arr.filter(condition);
}

/** Factorial Function
 * The factorial of a number (n!) is the product of all positive integers from n down to 1.
 * For example:
 * 5! =. 5 * 4 * 3 * 2 * 1 = 120.
 */

function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  let result = 1;

  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}

/** Prime Number Check
 * A prime number is a number greater than 1 that has only two divisors: 1 and itself.
 */

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

/** Fibonacci Sequence
 * The Fibonacci sequence starts with 0 and 1, and each new number is the sum of the previous two numbers.
 * Example: 0,1,1,2,3,5,8,13...
 */

function fibonacci(n) {
  let sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence[i] = sequence[i - 1] + sequence[1 - 2];
  }
  return sequence.slice(0, n);
}
