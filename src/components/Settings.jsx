import "./Settings.css";

export function Settings() {
  function resetGame() {
    if (confirm("Are you sure you want to reset the game?")) {
      if (!confirm("This will reset all your progress.\nPress OK to back out.")) {
        localStorage.clear();
        window.location.reload();
      }
    }
  }
  function developerMoneySet() {
    const amount = prompt("Enter the amount of money you want to set:");
    if (amount !== null) {
      const parsedAmount = parseInt(amount);
      if (!isNaN(parsedAmount)) {
        localStorage.setItem("money", parsedAmount);
        window.location.reload();
      }
    }
  }

  return (
    <>
      <section className="game-section settings" id="settings">
        <h2>Settings</h2>
        <div className="flexbox">
          <button onClick={resetGame} className="red">Reset Game</button>
          {/* <button onClick={developerMoneySet} className="yellow">Developer Money</button> */}
        </div>
      </section>
      <hr />
      <footer>
        <p>&copy; {new Date().getFullYear()} Arpan Shah; All rights reserved.</p>
        <p>Developed entirely by Arpan Shah</p>
        <p>Open Source Project (<a target="_blank" href="https://github.com/Arpan-Shah-102/coin-flipping-tycoon-2">See Code</a>)</p>
      </footer>
    </>
  );
}

export default Settings;