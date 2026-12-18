import { useState, useEffect } from "react";
import { coinSkins } from "../utils/coinSkins";
import "./Coin.css";

export function Coin({ onLoan, loanAmount, setLoanAmount, headsOdds, money, setMoney, setFlipInProgress, betLeverage, selectedCoinSkin }) {
  const [sideSelected, setSideSelected] = useState(localStorage.getItem('sideSelected') || 'heads');
  const [coinSide, setCoinSide] = useState(sideSelected == 'heads' ? 0 : 1);
  const [betAmount, setBetAmount] = useState(localStorage.getItem('betAmount') || 10);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    localStorage.setItem('sideSelected', sideSelected);
  }, [sideSelected]);
  useEffect(() => {
    localStorage.setItem('betAmount', betAmount);
  }, [betAmount]);

  function alterBetAmount(event) {
    let newBetAmount = parseInt(event.target.value);
    if (newBetAmount >= money * betLeverage) {
      newBetAmount = money * betLeverage;
    } else if (money >= 1000) {
      newBetAmount = Math.min(newBetAmount, 1000 * betLeverage);
    } else {
      newBetAmount = Math.max(1, newBetAmount);
    }
    setBetAmount(newBetAmount);
  }

  function handleChangeSide(newSide) {
    setSideSelected(newSide);
    setCoinSide(newSide == 'heads' ? 0 : 1);
  }

  function flipCoin() {
    if (isFlipping) {
      return;
    }
    if (betAmount > money * betLeverage) {
      alert("You don't have enough money to place that bet!");
      return;
    }
    setIsFlipping(true);
    setFlipInProgress(true);
    setMoney(Number(money) - parseInt(betAmount));
    setLoanAmount(onLoan ? Number(loanAmount) + 25 : loanAmount);
    const result = Math.random() < headsOdds ? 0 : 1;

    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        setCoinSide(i % 2);
      }, i * 250);
    }
    setTimeout(() => {
      setCoinSide(result);
      setIsFlipping(false);

      if (result == (sideSelected == 'heads' ? 0 : 1)) {
        setMoney(currentMoney => Number(currentMoney) + parseInt(betAmount) + parseInt(betAmount * betLeverage));
      }
      setFlipInProgress(false);
    }, 1000);
  }

  return (
    <main className="coin-section" id="coin">
      <img
        onClick={flipCoin}
        src={!coinSide ? coinSkins[selectedCoinSkin].heads : coinSkins[selectedCoinSkin].tails}
        alt={`Coin showing ${coinSide ? 'tails' : 'heads'}`}
        className={`coin ${isFlipping ? 'spinning' : ''}`}
      />
      <label>
        Bet:
        <input
          onChange={() => {alterBetAmount(event)}}
          type="number"
          value={betAmount}
          min="1"
          max={money >= 1000 ? 1000 * betLeverage : money * betLeverage}
          placeholder="Bet Amount"
          step="1"
          className="bet-input"
          disabled={isFlipping}
        />
      </label>
      <div className="side-selection">
        <button
          className={`${sideSelected != "heads" ? "secondary" : ""} blue heads`}
          onClick={() => handleChangeSide('heads')}
          disabled={isFlipping}
        >Heads</button>
        <button
          className={`${sideSelected != "tails" ? "secondary" : ""} red tails`}
          onClick={() => handleChangeSide('tails')}
          disabled={isFlipping}
        >Tails</button>
      </div>
    </main>
  )
}

export default Coin;