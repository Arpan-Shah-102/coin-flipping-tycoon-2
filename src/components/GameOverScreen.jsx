import { useEffect } from "react";
import "./GameOverScreen.css";

function restartFunction() {
  localStorage.clear();
  window.location.reload();
}
function takeLoanFunction(money, setMoney, setOnLoan, setLoanAmount, setGameLost, setGameLostType) {
  document.querySelector(".game-over-screen").classList.add("hidden");
  
  setOnLoan(true);
  setMoney(Number(money) + 250);
  setLoanAmount(250);
  setGameLost(false);
  setGameLostType("");
}
function continueFunction(money, setMoney, setOnLoan, setLoanAmount, setGameLost, setGameLostType) {
  document.querySelector(".game-over-screen").classList.add("hidden");
  setGameLost(false);
  setGameLostType("");
}
function placeholderFunction() {
  console.log("Not supposed to be called");
}

const gameLostLoanText = [
  "red",
  "You lose!",
  "You ran failed to repay your loan in time!",
  "Restart to try again.",
  "Restart",
  "",
  restartFunction,
  placeholderFunction
];
const gameLostLoanMoneylessText = [
  "red",
  "You lose!",
  "You ran out of money and already had a loan!",
  "Restart to try again.",
  "Restart",
  "",
  restartFunction,
  placeholderFunction
];
const gameLostText = [
  "red",
  "You ran out of money!",
  "Take a loan to continue",
  "or restart the game.",
  "Take Loan",
  "Restart",
  takeLoanFunction,
  restartFunction
];
const gameWonText = [
  "green",
  "Congratulations!",
  "You beat the game!",
  "You completed X, Y, and Z conditions!",
  "Continue",
  "",
  continueFunction,
  placeholderFunction
];

export function GameOverScreen({ gameLossScreenShown, setGameLossScreenShown, gameLostType, setGameLostType, gameLost, setGameLost, money, setMoney, setOnLoan, setLoanAmount }) {
  useEffect(() => {
    localStorage.setItem('gameLossScreenShown', gameLossScreenShown);
  }, [gameLossScreenShown]);

  useEffect(() => {
    const gameOverScreen = document.querySelector(".game-over-screen");
    const title = gameOverScreen.querySelector(".title");
    const desc1 = gameOverScreen.querySelector(".desc1");
    const desc2 = gameOverScreen.querySelector(".desc2");
    const btn1 = gameOverScreen.querySelector(".btn1");
    const btn2 = gameOverScreen.querySelector(".btn2");

    if (!gameLost) {
      gameOverScreen.classList.add("hidden");
      return;
    }

    let textArray;

    switch (gameLostType) {
      case "loan":
        textArray = gameLostLoanText;
        btn2.style.display = "none";
        break;
      case "loan-moneyless":
        textArray = gameLostLoanMoneylessText;
        btn2.style.display = "none";
        break;
      case "moneyless":
        textArray = gameLostText;
        btn2.style.display = "block";
        break;
      default:
        setGameLossScreenShown(true);
        textArray = gameWonText;
        btn2.style.display = "block";
        break;
    }

    btn1.classList.remove("green", "red");
    btn2.classList.remove("green", "red");
    btn1.classList.add(gameLostType === "win" ? "green" : "red");
    btn2.classList.add(gameLostType === "win" ? "green" : "red");

    gameOverScreen.classList.remove("hidden", "red", "green");
    gameOverScreen.classList.add(textArray[0]);
    title.textContent = textArray[1];
    desc1.textContent = textArray[2];
    desc2.textContent = textArray[3];
    btn1.textContent = textArray[4];
    btn2.textContent = textArray[5];
    btn1.onclick = () => textArray[6](money, setMoney, setOnLoan, setLoanAmount, setGameLost, setGameLostType);
    btn2.onclick = () => textArray[7]();
  }, [gameLost]);

  return (
    <div className="game-over-screen flexbox hidden">
      <h2 className="title"></h2>
      <p className="desc1"></p>
      <p className="desc2"></p>
      <button className="btn1 secondary"></button>
      <button className="btn2 secondary"></button>
    </div>
  );
}
export default GameOverScreen;