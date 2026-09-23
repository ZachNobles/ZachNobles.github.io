import React from 'react';

function buildGearPolygon(radius, teeth, length = 5) {
    const r = radius;              // outer radius in vw
    const innerR = r - length; // inner (valley) radius in vw

    const points = [];
    const step = 360 / teeth;

    // Center of the element in vw — assumes the element is (radius*2) vw wide
    const cx = radius; // half of element width
    const cy = radius; // half of element height

    const gapFrac = 0.12;      // fraction of slot taken by each gap side (left and right)
    const slopeFrac = 0.2;    // fraction of slot used by each slope (rise and fall)
    // tooth tip occupies the remaining center: 1 - 2*gapFrac - 2*slopeFrac

    const tipStart = gapFrac;
    const tipEnd = 1 - gapFrac;
    const riseEnd = tipStart + slopeFrac;
    const fallStart = tipEnd - slopeFrac;

    for (let i = 0; i < teeth; i++) {
        const base = i * step;
        const angles = [
            base,
            base + step * tipStart,
            base + step * riseEnd,
            base + step * fallStart,
            base + step * tipEnd,
            base + step,
        ];
        const radii = [innerR, innerR, r, r, innerR, innerR];

        for (let j = 0; j < angles.length; j++) {
            const rad = (angles[j] - 90) * Math.PI / 180;
            const x = cx + radii[j] * Math.cos(rad);
            const y = cy + radii[j] * Math.sin(rad);
            points.push(`${x.toFixed(3)}vw ${y.toFixed(3)}vw`);
        }
    }
  return `polygon(${points.join(', ')})`;
}

const Gear = (radius, teeth, x, y, classes, baseRotation = 0, toothLength = 5) => (
    <div className={`gear-wrapper ${classes}`} style={{
        width: `${radius * 2}vw`, height: `${radius * 2}vw`,
        top: `${y - radius}vw`, left: `${x - radius}vw`,
        position: "absolute",
        transform: `rotate(${-baseRotation}deg)`,
        transformOrigin: "center center",
    }}>
        <div className="gear" style={{
            clipPath: buildGearPolygon(radius, teeth, toothLength),
            backgroundColor: "var(--accent)",
            width: "100%", height: "100%",
        }}></div>
    </div>
);

export default Gear;