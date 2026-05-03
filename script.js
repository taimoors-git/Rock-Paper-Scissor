let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreBoard = document.querySelector("#user-score");
const comScoreBoard = document.querySelector("#computer-score");


const genComChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const ranIdx = Math.floor(Math.random() *3);
    return options[ranIdx];
}

const drawGame = () => {
    console.log("draw game");
    msg.innerText = "Draw. Play Again";
    msg.style.backgroundColor = "";
}
const showWinner = (userWin, userChoice, comChoice) => {
    if(userWin) {
        userScore++;
        userScoreBoard.innerText = userScore;
        console.log("you win");
        msg.innerText = `You Win!. ${userChoice} beated ${comChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        computerScore++;
        comScoreBoard.innerText = computerScore;
        console.log("computer win");
        msg.innerText = `You Lose!. ${userChoice} beated by ${comChoice}`;
        msg.style.backgroundColor = "red";
    }
}


const playGame = (userChoice) => {
    console.log("user choice:",userChoice);
    const comChoice = genComChoice();
    console.log("comp choice:",comChoice)

    if(comChoice == userChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice == "rock") {
            //scissor, paper
            userWin = comChoice == "paper" ? false : true;
        } else if (userChoice == "paper") {
            //scissor, rock
            userWin = comChoice == "scissor" ? false : true;
        } else {
            //rock, paper
            userWin = comChoice == "rock" ? false : true;
        }
        showWinner(userWin, comChoice, userChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})