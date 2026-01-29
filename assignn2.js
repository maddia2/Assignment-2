// This program prompts the user to enter integers until they type 'q' or 'Q'.
// Then it checks if the product of any two integers equals a third integer entered.

// Import readline module to get input from the console
const readline = require("readline");

// Create interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let numbers = [];

// Function to prompt user for input
function askForNumber() {
  rl.question("Enter an integer (or 'q' to quit): ", (input) => {
    // Check if user wants to quit
    if (input.toLowerCase() === "q") {
      console.log("\nYou entered:", numbers.join(", ") || "no numbers");

      checkCondition(numbers);
      rl.close();
      return;
    }

    // Try converting input to integer
    const num = parseInt(input, 10);

    // Error handling for invalid input
    if (isNaN(num)) {
      console.log("❌ Error: Please enter a valid integer or 'q' to quit.");
    } else {
      numbers.push(num);
      console.log(`✅ You entered: ${num}`);
    }

    // Ask again
    askForNumber();
  });
}

// Function to check if any two numbers' product equals another
function checkCondition(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      for (let k = 0; k < arr.length; k++) {
        if (i !== j && i !== k && j !== k) {
          if (arr[i] * arr[j] === arr[k]) {
            console.log(`\n✅ Condition is met: ${arr[i]} x ${arr[j]} = ${arr[k]}`);
            return;
          }
        }
      }
    }
  }
  console.log("\n❌ Condition is not met: No product of two numbers equals a third.");
}

// Start the program
askForNumber();
