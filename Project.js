let userScore = 0;
let computerScore = 0;
for (let round = 1; round <= 5; round++) {
  let userChoice = prompt(
    `round:${round}\n Enter your choices:rock, paper,scissor`
  );
  let choices = ["rock", "paper", "scissor"];
  let computerChoice = choices[Math.floor(Math.random() * 3)];
  console.log("User choice:", userChoice);
  console.log("Computer choice:", computerChoice);
  if (userChoice === computerChoice) {
    console.log("Draw");
  } else if (
    (userChoice === "scissor" && computerChoice === "paper") ||
    (userChoice === "rock" && computerChoice === "scissor") ||
    (userChoice === "paper" && computerChoice === "rock")
  ) {
    userScore++;
    console.log("You win");
  } else {
    computerScore++;
    console.log("You lost");
  }
}

console.log("===game state=====");
console.log("user score:", userScore);
console.log("computer score:", computerScore);

if (userScore === computerScore) {
  console.log("Draw");
} else if (userScore > computerScore) {
  console.log("You win");
} else {
  console.log("You loss");
}
