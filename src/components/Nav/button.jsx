import React from 'react'

export function NavButton({link, label}) {
    return(
        <a
        href={link}
        aria-label={label}
        className="NavButton"
        onMouseEnter={randomizeBackground}>
            <div className="buttonBackground">
                <span className="nav-button-background-text">{label}</span>
                <span className="nav-button-label">{label}</span>
            </div>
        </a>
    );
}

function randomizeBackground(event) {
  const accent = getComputedStyle(document.body).getPropertyValue("--accent").trim();
  const accent2 = getComputedStyle(document.body).getPropertyValue("--accent2").trim();
  const gradient = `linear-gradient(${Math.floor(Math.random() * 360)}deg, ${accent}, ${accent2})`;

  event.currentTarget.style.backgroundImage = gradient; // always the <a>
}