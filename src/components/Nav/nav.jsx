import React from 'react'
import { NavButton } from "./button";
import "./nav.css"

const Nav = () => {
    return <div id="nav">
        <NavButton link="projects" label="Projects" />
        <NavButton link="about" label="About" />
        <NavButton link="miscellaneous" label="Misc." />
    </div>;
}

export default Nav;