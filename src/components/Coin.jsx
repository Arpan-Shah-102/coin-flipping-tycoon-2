import { useState } from "react";
import "./Coin.css";

export function Coin({ money, setMoney, betLeverage }) {
  const [coinSkin, setCoinSkin] = useState('/heads-or-tails.png');
  const [coinSide, setCoinSide] = useState('null');
  const [betAmount, setBetAmount] = useState(localStorage.getItem('betAmount') || 10);

  return (
    <main className="coin-section">
      <img src={coinSkin} alt={coinSide !== 'null' ? coinSide : 'Coin'} />
      <label>
        Bet:
        <input type="number" value={betAmount} min="1" max={money * betLeverage} placeholder="Bet Amount"/>
      </label>
      <div className="side-selection">
        <button className="blue heads" onClick={() => setCoinSide('heads')}>Heads</button>
        <button className="red tails" onClick={() => setCoinSide('tails')}>Tails</button>
      </div>
    </main>
  )
}

export default Coin;