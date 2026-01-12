// Helper function: computer choice
function getComputerChoice() {
  const randomNumber = Math.random();

  if (randomNumber < 0.33) {
    return "rock";
  } else if (randomNumber < 0.66) {
    return "paper";
  } else {
    return "scissors";
  }
}

// Helper function: human choice
function getHumanChoice() {
  const choice = prompt("Enter rock, paper, or scissors:");
  alert("You typed: " + choice);
  console.log("You typed:", choice); // <- temporary debug
  return choice;
}


// Main game function
function playGame() {
  // scores live inside one game
  let humanScore = 0;
  let computerScore = 0;

  // one round logic
  function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
      console.log("It's a tie!");
      return;
    }

    if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    } else {
      computerScore++;
      console.log(`YOU LOSE!!!!!! HAHAHAHAHA ${computerChoice} beats ${humanChoice}`);
    }
  }

  // play 5 rounds
  for (let i = 1; i <= 5; i++) {
    console.log(`--- Round ${i} ---`);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }

  // final result
  console.log("=== Final Result ===");
  console.log("Human score:", humanScore);
  console.log("Computer score:", computerScore);

  if (humanScore > computerScore) {
    console.log("🏆 You win the game!");
  } else if (computerScore > humanScore) {
    console.log("YOU LOOSE!!!!! HAHAHAHAHA Computer wins the game!");
  } else {
    console.log("🤝 The game is a tie!");
  }
}

// start the game
playGame();
