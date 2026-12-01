import { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import Coin from './components/Coin'
import './App.css'

function App() {
  const [money, setMoney] = useState(localStorage.getItem('money') || 100);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [highestBetLeverage, setHighestBetLeverage] = useState(localStorage.getItem('highestBetLeverage') || 1);
  const [betLeverage, setBetLeverage] = useState(localStorage.getItem('betLeverage') || 1);
  const [unlockedCoinSkins, setUnlockedCoinSkins] = useState(JSON.parse(localStorage.getItem('unlockedCoinSkins')) || [0]);
  const [selectedCoinSkin, setSelectedCoinSkin] = useState(localStorage.getItem('selectedCoinSkin') || 0);
  
  function gameOver() {

  }

  useEffect(() => {
    localStorage.setItem('money', money)
    if (money <= 0) {
      gameOver();
    }
  }, [money]);
  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.body.className = theme;
  }, [theme]);

  return (
    <>
      <Navigation money={money} />
      <Coin
        money={money}
        setMoney={setMoney}
        betLeverage={betLeverage}
        selectedCoinSkin={selectedCoinSkin}
      />
    </>
  )
}

export default App
