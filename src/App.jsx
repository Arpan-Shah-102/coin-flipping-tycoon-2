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
  const [headsOdds, setHeadsOdds] = useState(localStorage.getItem('headsOdds') || 0.5);
  const [highestBetLeverage, setHighestBetLeverage] = useState(localStorage.getItem('highestBetLeverage') || 1);
  const [betLeverage, setBetLeverage] = useState(localStorage.getItem('betLeverage') || 1);
  const [unlockedCoinSkins, setUnlockedCoinSkins] = useState(JSON.parse(localStorage.getItem('unlockedCoinSkins')) || [0]);
  const [selectedCoinSkin, setSelectedCoinSkin] = useState(localStorage.getItem('selectedCoinSkin') || 0);
  const [upgradeLevels, setUpgradeLevels] = useState(JSON.parse(localStorage.getItem('upgradeLevels')) || { heads: 0, tails: 0 });
  const [leverageLevel, setLeverageLevel] = useState(localStorage.getItem('leverageLevel') || 0);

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
    localStorage.setItem('headsOdds', headsOdds);
  }, [headsOdds]);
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
  useEffect(() => {
    localStorage.setItem('upgradeLevels', JSON.stringify(upgradeLevels));
  }, [upgradeLevels]);
  useEffect(() => {
    localStorage.setItem('leverageLevel', leverageLevel);
  }, [leverageLevel]);

  return (
    <>
      <Navigation money={money} />
      <Coin
        money={money}
        setMoney={setMoney}
        betLeverage={betLeverage}
        selectedCoinSkin={selectedCoinSkin}
        headsOdds={headsOdds}
      />
      <Upgrades
        money={money}
        setMoney={setMoney}
        betLeverage={betLeverage}
        highestBetLeverage={highestBetLeverage}
        setBetLeverage={setBetLeverage}
        setHighestBetLeverage={setHighestBetLeverage}
        headsOdds={headsOdds}
        setHeadsOdds={setHeadsOdds}
        upgradeLevels={upgradeLevels}
        setUpgradeLevels={setUpgradeLevels}
        leverageLevel={leverageLevel}
        setLeverageLevel={setLeverageLevel}
      />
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
