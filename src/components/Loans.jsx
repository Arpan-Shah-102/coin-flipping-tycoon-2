import "./Loans.css";
import { delayAlert } from "../utils/utils";

export function Loans({ checkGameOver, loanAmount, setLoanAmount, money, setMoney, onLoan, setOnLoan }) {
  function getLoan() {
    if (onLoan) {
      delayAlert("You already have a loan");
      return;
    }
    setOnLoan(true);
    setMoney(Number(money) + 250);
    setLoanAmount(250);
  }
  function payLoan() {
    if (money < loanAmount) {
      delayAlert("Not enough money to pay off loan");
      return;
    }
    setOnLoan(false);
    setMoney(Number(money) - Number(loanAmount));
    setLoanAmount(0);
    checkGameOver();
  }

  return (
    <section className="game-section loans-section" id="loans">
      <h2>Loans</h2>
      <div className="flexbox loans-flex">
        <div className="box">
          <h4>Take a Loan</h4>
          <p>Loan Amount: $250</p>
          <p>Interest Rate: 10%</p>
          <button
            disabled={onLoan}
            onClick={getLoan}
            className={onLoan ? "green secondary" : "green"}
          >Take</button>
        </div>
        <div className="box">
          <h4>Pay Off a Loan</h4>
          <p>Current Balance: ${loanAmount}</p>
          <p>Expires above $500</p>
          <button
            disabled={!onLoan || money < loanAmount}
            onClick={payLoan}
            className={!onLoan ? "yellow secondary" : "yellow"}
          >Payback</button>
        </div>
      </div>
    </section>
  );
}

export default Loans;