// AGE CHECKER
function checkAge() {
  let age = document.getElementById("age").value;

  if (age >= 18) {
    alert("Eligible to vote");
  } else {
    alert("Not eligible to vote");
  }
}

// SIMPLE CALCULATOR
function calculator() {
  let n1 = Number(document.getElementById("num1").value);
  let n2 = Number(document.getElementById("num2").value);

  alert(
    "Addition: " + (n1 + n2) + "\n" +
    "Subtraction: " + (n1 - n2) + "\n" +
    "Multiplication: " + (n1 * n2) + "\n" +
    "Division: " + (n1 / n2)
  );
}

// GUESS NUMBER
function guessNumber() {
  let secretNumber = 7;
  let userGuess = Number(document.getElementById("guess").value);

  if (userGuess === secretNumber) {
    alert("🎉 Correct Guess!");
  } else {
    alert("❌ Wrong Guess. Try again!");
  }
}
