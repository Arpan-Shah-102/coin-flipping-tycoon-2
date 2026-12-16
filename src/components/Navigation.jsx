import { useState } from "react";
import "./Navigation.css";

export function Navigation({money}) {
  const [menuShown, setMenuShown] = useState(false);
  const [achievementsShown, setAchievementsShown] = useState(false);

  function toggleMenu(e) {
    if (e.target === e.currentTarget || e.target.tagName === 'path') {
      if (achievementsShown) {
        setAchievementsShown(false);
      }
      setMenuShown(!menuShown);
    }
  }
  function toggleAchievements(e) {
    if (e.target === e.currentTarget || e.target.tagName === 'path') {
      if (menuShown) {
        setMenuShown(false);
      }
      setAchievementsShown(!achievementsShown);
    }
  }
  function navigateToSection(e, sectionId) {
    e.preventDefault();
    document.getElementById(sectionId).scrollIntoView({ behavior: "smooth" });
    setMenuShown(false);
  }

  return (
    <>
      <nav>
        <svg onClick={toggleMenu} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M3,18V16H21v2H3Zm0-5V11H21v2H3ZM3,8V6H21V8H3Z"/></svg>

        <h2>${Number(money).toLocaleString()}</h2>

        <svg onClick={toggleAchievements} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#e3e3e3"><path d="M4,19H8V11H4v8Zm6,0h4V5H10V19Zm6,0h4V13H16v6ZM2,21V9H8V3h8v8h6V21H2Z"/></svg>
      </nav>

    <section onClick={toggleMenu} className={`menu bg ${menuShown ? 'shown' : ''}`}>
      <div className="menu">
        <h2>Menu</h2>
        <ul>
          <li><a href="#coin" onClick={(e) => navigateToSection(e, "coin")}>Coin</a></li>
          <li><a href="#upgrades" onClick={(e) => navigateToSection(e, "upgrades")}>Upgrades</a></li>
          <li><a href="#coin-skins" onClick={(e) => navigateToSection(e, "coin-skins")}> Skins</a></li>
          <li><a href="#loans" onClick={(e) => navigateToSection(e, "loans")}> Loans</a></li>
          <li><a href="#settings" onClick={(e) => navigateToSection(e, "settings")}>Settings</a></li>
        </ul>
      </div>
    </section>

    <section onClick={toggleAchievements} className={`achievements bg ${achievementsShown ? 'shown' : ''}`}>
      <div className="achievements">
        <h2>Achievements</h2>
        <p className="close-achievements" onClick={toggleAchievements}>X</p>
        <ul>
          <li className="achievement">
            <h6 className="achievement-icon">🏆</h6>
            <h3 className="achievement-name">Example Achievement</h3>
            <p className="achievement-desc">Achievement description; achievements aren't ready yet.</p>
          </li>
          <li className="achievement locked">
            <h6 className="achievement-icon">🔒</h6>
            <h3 className="achievement-name">Locked Example Achievement</h3>
            <p className="achievement-desc">Achievement description; achievements aren't ready yet.</p>
          </li>
        </ul>
      </div>
    </section>
    </>
  )
} 

export default Navigation;