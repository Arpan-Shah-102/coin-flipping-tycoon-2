import { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import Coin from './components/Coin'
import Upgrades from './components/Upgrades'
import CoinSkins from './components/CoinSkins'
import Settings from './components/Settings'
import './App.css'

function App() {
  const [gameLost, setGameLost] = useState(false);
  const [money, setMoney] = useState(localStorage.getItem('money') || (gameLost ? 0 : 100));
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [highestBetLeverage, setHighestBetLeverage] = useState(localStorage.getItem('highestBetLeverage') || 1);
  const [betLeverage, setBetLeverage] = useState(localStorage.getItem('betLeverage') || 1);
  const [unlockedCoinSkins, setUnlockedCoinSkins] = useState(JSON.parse(localStorage.getItem('unlockedCoinSkins')) || [0]);
  const [selectedCoinSkin, setSelectedCoinSkin] = useState(localStorage.getItem('selectedCoinSkin') || 0);

  function gameOver() {
    setGameLost(true);
  }

  useEffect(() => {
    localStorage.setItem('money', money);
    if (money <= 0) {
      gameOver();
    }
  }, [money]);
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.body.className = theme;
  }, [theme]);
  useEffect(() => {
    localStorage.setItem('gameLost', gameLost);
  }, [gameLost]);

  useEffect(() => {
    localStorage.setItem('unlockedCoinSkins', JSON.stringify(unlockedCoinSkins));
  }, [unlockedCoinSkins]);
  useEffect(() => {
    localStorage.setItem('selectedCoinSkin', selectedCoinSkin);
  }, [selectedCoinSkin]);

  useEffect(() => {
    localStorage.setItem('betLeverage', betLeverage);
  }, [betLeverage]);
  useEffect(() => {
    localStorage.setItem('highestBetLeverage', highestBetLeverage);
  }, [highestBetLeverage]);

  return (
    <>
      <Navigation money={money} />
      <Coin
        money={money}
        setMoney={setMoney}
        betLeverage={betLeverage}
        selectedCoinSkin={selectedCoinSkin}
      />
      {/* <Upgrades
        money={money}
        setMoney={setMoney}
      /> */}
      <CoinSkins
        money={money}
        setMoney={setMoney}
        unlockedCoinSkins={unlockedCoinSkins}
        setUnlockedCoinSkins={setUnlockedCoinSkins}
        selectedCoinSkin={selectedCoinSkin}
        setSelectedCoinSkin={setSelectedCoinSkin}
      />
      <Settings />
    </>
  )
}

export default App
