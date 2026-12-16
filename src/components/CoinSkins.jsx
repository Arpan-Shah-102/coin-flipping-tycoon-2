import "./CoinSkins.css";
import { coinSkins } from "../utils/coinSkins";
import { delayAlert } from "../utils/utils";

export function CoinSkins({ checkGameOver, money, setMoney, unlockedCoinSkins, setUnlockedCoinSkins, selectedCoinSkin, setSelectedCoinSkin }) {
  function buySkin(skin, index) {
    if (unlockedCoinSkins.includes(index)) {
      changeSkin(index);
      return;
    }
    if (money < skin.price) {
      delayAlert("Not enough money to buy skin");
      return;
    }
    
    setMoney(money - skin.price);
    setUnlockedCoinSkins([...unlockedCoinSkins, index]);
    changeSkin(index);
    checkGameOver();
  }
  function changeSkin(index) {
    setSelectedCoinSkin(index);
  }

  return (
    <section className="game-section theme-section" id="coin-skins">
      <h2>Skins</h2>
      <div className="flexbox">

        {coinSkins.map((skin, index) => (
          <div className="box coin-skin" key={index}>
            <h4>{skin.name}</h4>
            <div className="flexbox coin-images">
              <img src={skin.heads} alt={`${skin.name} Coin Heads`} />
              <img src={skin.tails} alt={`${skin.name} Coin Tails`} />
            </div>
            <button
              disabled={money < skin.price && !unlockedCoinSkins.includes(index)}
              className={`buy-button ${selectedCoinSkin == index ? "green" : unlockedCoinSkins.includes(index) ? "yellow secondary" : money >= skin.price ? "blue" : "red"}`}
              onClick={() => {buySkin(skin, index)}}
            >{selectedCoinSkin == index ? "Selected" : unlockedCoinSkins.includes(index) ? "Change" : `$${skin.price.toLocaleString()}`}</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CoinSkins;