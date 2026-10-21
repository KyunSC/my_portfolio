"use client";

import { useId, useState, type CSSProperties } from "react";

const BARS = [48, 76, 63, 112, 144];

/** Small, real CSS volumes: no canvas, render loop, or downloaded model assets. */
export default function FinanceModels() {
  const [rotation, setRotation] = useState(-24);
  const controlId = useId();

  return (
    <div className="finance-models">
      <div
        className="finance-model-viewport"
        role="img"
        aria-label="Three-dimensional sculpture of five rising market bars and two stacks of coins. Decorative market illustration, not live data."
      >
        <div className="finance-model-scene" style={{ "--model-rotation": `${rotation}deg` } as CSSProperties} aria-hidden="true">
          <div className="finance-model-floor" />
          {BARS.map((height, index) => (
            <div
              key={index}
              className="finance-model-bar"
              style={{ "--bar-height": `${height}px`, "--bar-x": `${index * 44 - 104}px` } as CSSProperties}
            >
              <span className="finance-bar-front" />
              <span className="finance-bar-back" />
              <span className="finance-bar-left" />
              <span className="finance-bar-right" />
              <span className="finance-bar-top" />
            </div>
          ))}
          {[4, 7].map((count, stack) => (
            <div className={`finance-coin-stack finance-coin-stack-${stack}`} key={stack}>
              {Array.from({ length: count }, (_, index) => (
                <div className="finance-model-coin" key={index} style={{ transform: `translateZ(${index * 7}px)` }}>
                  {Array.from({ length: 4 }, (_, layer) => <span className="finance-coin-edge" key={layer} style={{ transform: `translateZ(${layer * 1.5}px)` }} />)}
                  <span className="finance-coin-face">$</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="finance-model-controls">
        <label htmlFor={controlId}>EXPLORE THE SCULPTURE</label>
        <input id={controlId} type="range" min="-55" max="35" value={rotation} onChange={event => setRotation(Number(event.target.value))} aria-label="Rotate market sculpture" aria-valuetext={`${rotation} degrees`} />
        <button type="button" onClick={() => setRotation(-24)}>Reset view</button>
      </div>
    </div>
  );
}
