import { useState, useEffect } from "react";
import { coinSkins } from "../utils/coinSkins";
import "./Coin.css";

export function Coin({ money, setMoney, betLeverage, selectedCoinSkin }) {
  const [coinSkin, setCoinSkin] = useState('/heads-or-tails.png');
  const [sideSelected, setSideSelected] = useState(localStorage.getItem('sideSelected') || 'heads');
  const [coinSide, setCoinSide] = useState(sideSelected == 'heads' ? 0 : 1);
  const [betAmount, setBetAmount] = useState(localStorage.getItem('betAmount') || 10);

  useEffect(() => {
    localStorage.setItem('sideSelected', sideSelected);
  }, [sideSelected]);
  useEffect(() => {
    localStorage.setItem('betAmount', betAmount);
  }, [betAmount]);

  function alterBetAmount(event) {
    let newBetAmount = parseInt(event.target.value);
    if (newBetAmount > money * betLeverage) {
      newBetAmount = money * betLeverage;
    } else {
      newBetAmount = Math.max(1, newBetAmount);
    }
    setBetAmount(newBetAmount);
  }

  function handleChangeSide(newSide) {
    setSideSelected(newSide);
    setCoinSide(newSide == 'heads' ? 0 : 1);
  }

  const coin = document.querySelector('.coin');
  const betInput = document.querySelector('.bet-input');
  const sideButtons = document.querySelectorAll('.side-selection button');
  function flipCoin() {
    if (betAmount > money) {
      alert("You don't have enough money to place that bet!");
      return;
    }
    setMoney(Number(money) - Number(betAmount));
    const result = Math.random() < 0.5 ? 0 : 1;

    betInput.disabled = true;
    sideButtons.forEach(button => button.disabled = true);
    coin.classList.add('spinning');

    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        setCoinSide(i % 2);
      }, i * 250);
    }
    setTimeout(() => {
      coin.classList.remove('spinning');
      setCoinSide(result);

      betInput.disabled = false;
      sideButtons.forEach(button => button.disabled = false);

      if (result == (sideSelected == 'heads' ? 0 : 1)) {
        const winnings = betAmount * 2;
        setMoney(Number(money) + winnings);
      }
    }, 1000);
  }

  return (
    <main className="coin-section">
      <img
        onClick={flipCoin}
        src={!coinSide ? coinSkins[selectedCoinSkin].heads : coinSkins[selectedCoinSkin].tails}
        alt={`Coin showing ${coinSide ? 'tails' : 'heads'}`}
        className="coin"
      />
      <label>
        Bet:
        <input
          onChange={() => {alterBetAmount(event)}}
          type="number"
          value={betAmount}
          min="1"
          max={money * betLeverage}
          placeholder="Bet Amount"
          step="1"
          className="bet-input"
        />
      </label>
      <div className="side-selection">
        <button
          className={`${sideSelected != "heads" ? "secondary" : ""} blue heads`}
          onClick={() => handleChangeSide('heads')}
        >Heads</button>
        <button
          className={`${sideSelected != "tails" ? "secondary" : ""} red tails`}
          onClick={() => handleChangeSide('tails')}
        >Tails</button>
      </div>
    </main>
  )
}

export default Coin;