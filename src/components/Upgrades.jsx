import "./Upgrades.css";

export default function Upgrades({ money, setMoney }) {
  return (
    <section className="game-section upgrades-section">
      <h2>Upgrades</h2>
      <div className="inner-section upgrades-inner-chances">
        <h3>Chances</h3>
        <div className="flexbox upgrades-flex">
          <div className="box">
            <h4>Heads</h4>
            <p>Current Chance: 50%</p>
            <p>+1%</p>
            <button className="blue">$100</button>
          </div>
          <div className="box">
            <h4>Tails</h4>
            <p>Current Chance: 50%</p>
            <p>+1%</p>
            <button className="red">$100</button>
          </div>
        </div>
      </div>
      <div className="inner-section upgrades-inner-leverage">
        <h3>Leverage</h3>
        <div className="flexbox leverage-flex">
          <div className="box">
            <h4>Improve</h4>
            <p>Max Leverage: 1x</p>
            <p>+0.1x</p>
            <button className="yellow secondary">$150</button>
          </div>
          <div className="box">
            <h4>Change</h4>
            <input step="0.1" min="1.0" max="10.0" type="number" placeholder="Enter new leverage" value="1.0" />
          </div>
        </div>
      </div>
    </section>
  );
}