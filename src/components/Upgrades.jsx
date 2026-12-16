import "./Upgrades.css";
import {upgradePrices, leveragePrices} from "../utils/upgradePrices";
import { delayAlert, moneyFormat } from "../utils/utils";

export default function Upgrades({ checkGameOver, leverageLevel, setLeverageLevel, upgradeLevels, setUpgradeLevels, money, setMoney, betLeverage, highestBetLeverage, setBetLeverage, setHighestBetLeverage, headsOdds, setHeadsOdds }) {
  function upgradeChance(type) {
    if (upgradePrices[Math.abs(upgradeLevels[type])] === 'Max' && upgradeLevels[type] > 0) {
      delayAlert("Max level already reached");
      return;
    }
    if (money < upgradePrices[Math.abs(upgradeLevels[type])]) {
      alert("Not enough money to upgrade");
      return;
    }

    setMoney(isNaN(upgradePrices[Math.abs(upgradeLevels[type])]) ? money - upgradePrices[Math.abs(upgradeLevels[type]) - 1] : money - upgradePrices[Math.abs(upgradeLevels[type])]);
    setHeadsOdds(type == 'heads' ? Number(headsOdds) + 0.01 : Number(headsOdds) - 0.01);
    if (type == 'heads') {
      setUpgradeLevels({
        heads: upgradeLevels.heads + 1,
        tails: upgradeLevels.tails - 1
      });
    } else if (type == 'tails') {
      setUpgradeLevels({
        heads: upgradeLevels.heads - 1,
        tails: upgradeLevels.tails + 1
      });
    }
    checkGameOver();
  }

  function upgradeLeverage() {
    if (leveragePrices[leverageLevel] === 'Max') {
      delayAlert("Max level already reached");
      return;
    }
    if (money < leveragePrices[leverageLevel]) {
      alert("Not enough money to upgrade");
      return;
    }

    setMoney(money - leveragePrices[leverageLevel]);
    setLeverageLevel(leverageLevel + 1);
    setHighestBetLeverage(Number(highestBetLeverage) + 0.1);
    setBetLeverage(Number(betLeverage) + 0.1);
    checkGameOver();
  }

  function changeLeverage(event) {
    const leverage = parseFloat(event.target.value);
    if (leverage < 1.0 || leverage > Number(highestBetLeverage).toFixed(1)) {
      delayAlert("Please enter a valid leverage amount");
      return;
    }

    setBetLeverage(leverage);
  }

  return (
    <section className="game-section upgrades-section" id="upgrades">
      <h2>Upgrades</h2>
      <div className="inner-section upgrades-inner-chances">
        <h3>Chances</h3>
        <div className="flexbox upgrades-flex">
          <div className="box">
            <h4>Heads</h4>
            <p>Current Chance: {Math.round(parseFloat(headsOdds * 100))}%</p>
            <p>+1%</p>
            <button
              disabled={upgradePrices[Math.abs(upgradeLevels.heads)] == "Max" || money < upgradePrices[Math.abs(upgradeLevels.heads)]}
              className={upgradePrices[Math.abs(upgradeLevels.heads)] == "Max" && upgradeLevels.heads > 0 ? "green" : "blue"}
              onClick={() => upgradeChance('heads')}
            >{moneyFormat(upgradePrices[Math.abs(upgradeLevels.heads)] && upgradeLevels.heads < 0 ? upgradePrices[Math.abs(upgradeLevels.heads) - 1] : upgradePrices[Math.abs(upgradeLevels.heads)])}</button>
          </div>
          <div className="box">
            <h4>Tails</h4>
            <p>Current Chance: {Math.round(parseFloat((1 - headsOdds) * 100))}%</p>
            <p>+1%</p>
            <button
              disabled={(upgradePrices[Math.abs(upgradeLevels.tails)] == "Max" && upgradeLevels.tails > 0) || money < upgradePrices[Math.abs(upgradeLevels.tails)]}
              className={upgradePrices[Math.abs(upgradeLevels.tails)] == "Max" && upgradeLevels.tails > 0 ? "green" : "red"}
              onClick={() => upgradeChance('tails')}
            >{moneyFormat(upgradePrices[Math.abs(upgradeLevels.tails)] && upgradeLevels.tails < 0 ? upgradePrices[Math.abs(upgradeLevels.tails) - 1] : upgradePrices[Math.abs(upgradeLevels.tails)])}</button>
          </div>
        </div>
      </div>
      <div className="inner-section upgrades-inner-leverage">
        <h3>Leverage</h3>
        <div className="flexbox leverage-flex">
          <div className="box">
            <h4>Improve</h4>
            <p>+0.1x</p>
            <button
              disabled={leveragePrices[leverageLevel] == "Max" || money < leveragePrices[leverageLevel]}
              className={leveragePrices[leverageLevel] == "Max" ? "green" : "yellow"}
              onClick={upgradeLeverage}
            >{moneyFormat(leveragePrices[leverageLevel])}</button>
          </div>
          <div className="box">
            <h4>Change</h4>
            <p>Max Leverage: {Number(highestBetLeverage).toFixed(1)}x</p>
            <input
              onChange={changeLeverage}
              step="0.1"
              min="1.0"
              max={Number(highestBetLeverage).toFixed(1)}
              type="number"
              placeholder="Enter Leverage"
              defaultValue={parseFloat(betLeverage).toFixed(1)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}