import { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import Coin from './components/Coin'
import Upgrades from './components/Upgrades'
import CoinSkins from './components/CoinSkins'
import Loans from './components/Loans'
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
  const [onLoan, setOnLoan] = useState(localStorage.getItem('onLoan') === 'true');
  const [loanAmount, setLoanAmount] = useState(localStorage.getItem('loanAmount') || 0);

  function gameOver(isLoanActive) {
    setGameLost(true);
  }

  useEffect(() => {
    localStorage.setItem('money', money);
  }, [money]);
  useEffect(() => {
    localStorage.setItem('headsOdds', headsOdds);
  }, [headsOdds]);
  useEffect(() => {
    localStorage.setItem('gameLost', gameLost);
  }, [gameLost]);

  useEffect(() => {
    localStorage.setItem('unlockedCoinSskins', JSON.stringify(unlockedCoinSkins));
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

  useEffect(() => {
    localStorage.setItem('onLoan', onLoan);
  }, [onLoan]);
  useEffect(() => {
    localStorage.setItem('loanAmount', loanAmount);
  }, [loanAmount]);

  function checkGameOver() {
    if (onLoan && loanAmount > 500) {
      gameOver('loan');
    } else if (money < 1 && onLoan) {
      gameOver('loan-moneyless');
    } else if (money < 1) {
      gameOver('moneyless');
    }
  }

  return (
    <>
      <Navigation money={money} />
      <Coin
        money={money}
        setMoney={setMoney}
        betLeverage={betLeverage}
        selectedCoinSkin={selectedCoinSkin}
        headsOdds={headsOdds}
        onLoan={onLoan}
        loanAmount={loanAmount}
        setLoanAmount={setLoanAmount}
        checkGameOver={checkGameOver}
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
        checkGameOver={checkGameOver}
      />
      <CoinSkins
        money={money}
        setMoney={setMoney}
        unlockedCoinSkins={unlockedCoinSkins}
        setUnlockedCoinSkins={setUnlockedCoinSkins}
        selectedCoinSkin={selectedCoinSkin}
        setSelectedCoinSkin={setSelectedCoinSkin}
        checkGameOver={checkGameOver}
      />
      <Loans
        money={money}
        setMoney={setMoney}
        onLoan={onLoan}
        setOnLoan={setOnLoan}
        loanAmount={loanAmount}
        setLoanAmount={setLoanAmount}
        checkGameOver={checkGameOver}
      />
      <Settings />
    </>
  )
}

export default App
