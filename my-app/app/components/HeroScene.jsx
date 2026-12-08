"use client";

import { useState } from "react";

export default function HeroScene() {
  const [skipped, setSkipped] = useState(false);

  return (
    <div className="hero-scene" data-skipped={skipped}>
      <div className="hero-scene__art" id="hero-visual" aria-hidden="true">
        <div className="hero-scene__glow" />
        <div className="hero-scene__grid" />
        <svg
          className="hero-scene__field"
          viewBox="0 0 1200 800"
          fill="none"
          preserveAspectRatio="xMidYMid meet"
        >
          <g className="hero-scene__boundary">
            <path d="M-70 515C74 238 312 92 601 82c292-10 552 151 690 441" />
            <path d="M-38 570C122 337 322 224 600 212c277-12 482 105 639 353" />
            <path d="M21 626c145-158 323-241 579-250 260-9 445 72 582 230" />
            <path d="M112 672c136-96 281-145 488-151 211-6 360 42 491 140" />
            <path d="M205 710c112-53 234-79 394-82 164-3 286 20 400 75" />
          </g>
          <path className="hero-scene__pitch" d="m532 405 137-5 54 228-246 5z" />
          <g className="hero-scene__marking">
            <path d="m550 430 105-4 38 174-180 4z" />
            <path d="m542 465 123-5m-141 105 175-4" />
            <path d="m560 443 9 0m76-3 9 0m-88 158 9 0m124-3 9 0" />
            <path d="M600 523h2m-1-1v2" />
          </g>
          <g className="hero-scene__network">
            <circle cx="260" cy="436" r="3.5" />
            <circle cx="384" cy="328" r="3.5" />
            <circle cx="786" cy="336" r="3.5" />
            <circle cx="942" cy="448" r="3.5" />
            <circle cx="337" cy="593" r="3.5" />
            <circle cx="859" cy="582" r="3.5" />
            <path d="m260 436 124-108 129 91m151-4 122-79 156 112M337 593l100-70 17 70m246-4 84-75 75 68" stroke="#C0FF75" strokeOpacity=".65" strokeWidth="1" />
          </g>
        </svg>
        <div className="hero-scene__props" aria-hidden="true">
          <svg className="hero-prop hero-prop--ball" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="35" />
            <path d="M28 21c14 15 25 43 27 58M45 16c14 16 26 43 29 60" />
          </svg>
          <svg className="hero-prop hero-prop--stumps" viewBox="0 0 120 130" fill="none">
            <path d="M30 35v77m30-77v77m30-77v77M25 112h70M25 30h70" />
            <path d="M43 24v12m30-12v12" />
          </svg>
          <svg className="hero-prop hero-prop--bat" viewBox="0 0 100 150" fill="none">
            <path d="m47 108 14 12-13 20-14-12z" />
            <path d="M48 106 34 94c-5-5-8-12-7-19l6-45c1-8 9-12 16-8l18 10c7 4 10 12 8 20L62 94c-2 7-7 12-14 12Z" />
            <path d="m35 92 27 16" />
          </svg>
          <svg className="hero-prop hero-prop--helmet" viewBox="0 0 140 110" fill="none">
            <path d="M20 68c0-29 21-51 49-51 26 0 45 17 49 42l4 23H20V68Z" />
            <path d="M38 77V58c0-12 8-22 19-25m24 48 12 22m10-22 3 22m-54-22-8 22m39-22 1 22m-25-22-1 22" />
            <path d="M115 61h14m-11 16h13" />
          </svg>
        </div>
      </div>
      {!skipped && (
        <button
          className="hero-scene__skip"
          type="button"
          aria-controls="hero-visual"
          onClick={() => setSkipped(true)}
        >
          Skip intro
        </button>
      )}
    </div>
  );
}
