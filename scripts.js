let userScore = 0;
let comScore = 0;

const choices = document.querySelectorAll(".choice");
const score = document.querySelector("#user-score");
const compScore = document.querySelector("#computer-score");
const msg = document.querySelector("#msg");

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");

    playGame(userChoice);
    })
});

const genComChoice = () => {
    const options = ["rock", "paper", "scissor"]
    let idx = Math.floor(Math.random()*3);
    return options[idx];
}



const playGame = (userChoice) => {
    console.log(userChoice);
    const comChoice = genComChoice();
    console.log(comChoice);
    
    if(userChoice == comChoice) {
        drawGame();
    } else {
        let userWin = true;
        if(userChoice == "rock") {
            userWin = comChoice == "paper" ? false : true;
        } else if (userChoice == "paper") {
            userWin = comChoice == "scissor" ? false : true;
        } else {
            userWin = comChoice == "rock" ? false : true;
        }
        showWinner(userWin);
    }
}

const showWinner = (userWin) => {
    if(userWin) {
        userScore++;
        score.innerText = userScore;
        msg.innerText = "YOU WIN!";
        console.log("You win");
        msg.style.backgroundColor = "green";

    } else {
        comScore++;
        compScore.innerText = comScore;
        console.log("you lose");
        msg.innerText = "YOU LOSE!";
        msg.style.backgroundColor = "red";
    }
}

const drawGame = () => {
    console.log("draw");
    msg.innerText = "DRAW!"
    msg.style.backgroundColor = "";
}