import React from 'react'
import { NavButton } from "./button";
import "./nav.css"

const MiscNav = () => {
    return <div id="nav">
        <NavButton link="scrabble" label="Scrabble score keeper" />
        <NavButton link="binary" label="RPI logo binary encoder" />
        <NavButton link="alex" label="Alex" />
    </div>;
}

export default MiscNav;