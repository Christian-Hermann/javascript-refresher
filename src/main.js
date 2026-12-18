console.log("Hello, JavaScript!");

function addNumbers(a, b) {
  // Your code here
  return a + b;
}

console.log(addNumbers(5, 3));
console.log(addNumbers(10, 20));

// Exercise 2 - Check if a number is even

function isEven(num) {
  // Your code here
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

console.log(isEven(4));
console.log(isEven(7));
console.log(isEven(10));

// Exercise 3 - Multiple conditionals

function checkNumber(num) {
  // Your code here
  if (num > 0) {
    return "Positive";
  } else if (num < 0) {
    return "Negative";
  } else {
    return "Zero";
  }
}

console.log(checkNumber(10));
console.log(checkNumber(-5));
console.log(checkNumber(0));

// Exercise 4 - Sum an array

function sumArray(numbers) {
  // Your code here
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total;
}

console.log(sumArray([1, 2, 3, 4, 5]));
console.log(sumArray([10, 20, 30]));

// Exercise 5 - Count even numbers

function countEven(numbers) {
  // Your code here
  let count = 0;
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      count++;
    }
  }
  return count;
}

console.log(countEven([1, 2, 3, 4, 5, 6]));
console.log(countEven([10, 20, 30]));
console.log(countEven([1, 3, 5]));

// Exercise 6 - Find the largest number

function findMax(numbers) {
  // Your code here
  let max = numbers[0];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i];
    }
  }
  return max;
}

console.log(findMax([3, 7, 2, 9, 4]));
console.log(findMax([10, 50, 20]));
console.log(findMax([-10, -3, -7]));
