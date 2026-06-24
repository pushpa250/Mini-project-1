function playGame(playerChoice) {

    const choices = ["Rock", "Paper", "Scissors"];
    const aiChoice = choices[Math.floor(Math.random() * 3)];

    let result = "";

    if (playerChoice === aiChoice) {
        result = "It's a Draw!";
    } 
    else if (
        (playerChoice === "Rock" && aiChoice === "Scissors") ||
        (playerChoice === "Paper" && aiChoice === "Rock") ||
        (playerChoice === "Scissors" && aiChoice === "Paper")
    ) {
        result = "You Win! 🎉";
    } 
    else {
        result = "AI Wins! 🤖";
    }

    document.getElementById("playerChoice").textContent =
        "Your Choice: " + playerChoice;

    document.getElementById("aiChoice").textContent =
        "AI Choice: " + aiChoice;

    document.getElementById("winner").textContent = result;
}