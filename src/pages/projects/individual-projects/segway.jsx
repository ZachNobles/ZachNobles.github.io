import React from 'react'
import { Divider } from "@mui/material"
import { scroll } from "../scroll animation.js"

import { body1, body2, body3 } from './content/segway.js'
import segway_static from "./images/segway.jpg"
import segway_video from "./images/segway.gif"
import segway_simulation from "./images/segway_simulation.png"

const SegwayProject = () => {
    return <div>
        <div className="projects-container">
            <div className="pleft pimg-container"><img className="pimg" src={segway_static} alt="an arduino doing a wheelie" /></div>
            <div className="pright">
                <div className="glyph ptitle no-highlight pointer" data-text="self-balancing segway" id="segway" onClick={scroll}>self-balancing segway</div>
                <div className="glyph psubtitle">class project, mechatronics - fall 2025</div>
                <Divider variant="middle" flexItem className="pdivider" style={{backgroundColor: "#8084fe"}}></Divider>
                <div className="geometric pbody">{body1}</div>
            </div>
        </div>

        <div className="gap"></div>

        <div className="projects-container">
            <div className="pleft">
                <div className="geometric pbody">{body2}</div>
                <svg className="pimg"viewBox="0 0 24 12" xmlns="http://www.w3.org/2000/svg" id="segway-fbd">
                    <path d="M12 2L2 22h20L12 2z" />
                </svg>
            </div>
            <div className="pright pimg-container"><img className="pimg" src={segway_simulation} alt="an arduino doing a wheelie" /></div>
        </div>

        <div className="projects-container">
            <div className="pleft pimg-container"><img className="pimg" src={segway_video} alt="an arduino doing a wheelie" /></div>
            <div className="pright geometric pbody">{body3}</div>
        </div>
    </div>
}


export default SegwayProject;