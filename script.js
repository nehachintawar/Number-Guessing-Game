// Step 1: Variables
let randomNumber = Math.floor(Math.random() * 100) + 1; // Random number 1-100
let attempts = 0; // Number of tries

// Step 2: Select HTML elements
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const restartBtn = document.getElementById("restartBtn");

// Step 3: Guess button logic using if/else + operators
guessBtn.addEventListener("click", () => {
  // Get user input (String → convert to Number)
  let userGuess = Number(guessInput.value);

  // Increase attempts count
  attempts++;

  // Step 4: Logic (if/else + operators)
  if (!userGuess || userGuess < 1 || userGuess > 100) {
    // Validation: user enters wrong input
    message.textContent = "Enter a valid number between 1 and 100";
  } else if (userGuess === randomNumber) {
    // Correct guess
    message.textContent = `Correct! The number was ${randomNumber}`;
    message.style.color = "lightgreen";
    guessBtn.disabled = true; // stop game
  } else if (userGuess < randomNumber) {
    // Too low
    message.textContent = "Too low! Try again.";
    message.style.color = "yellow";
  } else {
    // Too high
    message.textContent = "Too high! Try again.";
    message.style.color = "orange";
  }

  // Step 5: Show attempts
  attemptsText.textContent = `Attempts: ${attempts}`;

  // Clear input box
  guessInput.value = "";
});

// Step 6: Restart button logic
restartBtn.addEventListener("click", () => {
  randomNumber = Math.floor(Math.random() * 100) + 1; // New number
  attempts = 0; // Reset attempts
  message.textContent = ""; // Clear message
  attemptsText.textContent = "";
  guessBtn.disabled = false; // Enable button again
  guessInput.value = "";
});
