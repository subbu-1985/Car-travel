import React from 'react';

function Wheel({ x, y, scale = 1 }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle r="59" fill="#20272b" stroke="#11181d" strokeWidth="3"/>
    <circle r="53" fill="url(#tire-shade)" stroke="#485057" strokeWidth="2"/>
    <g className="art-wheel-spin">
      <circle r="43" fill="url(#rim-metal)" stroke="#858f94" strokeWidth="2"/>
      <circle r="36" fill="#303a40"/>
      {Array.from({ length: 6 }, (_, index) => <g key={index} transform={`rotate(${index * 60})`}>
        <path d="M-6-8l-12-28 10-4 12 27 9 9-5 8z" fill="url(#rim-metal)" stroke="#758188" strokeWidth="1.5"/>
        <path d="M-3-12l-7-20 5 1 11 20z" fill="#e2e7e7" opacity=".8"/>
      </g>)}
      <circle r="12" fill="url(#rim-metal)" stroke="#59666d" strokeWidth="2"/>
      <circle r="5" fill="#59666d"/>
      {Array.from({ length: 5 }, (_, index) => <circle key={index} cx="0" cy="-9" r="1.8" fill="#58646a" transform={`rotate(${index * 72})`}/>)}
    </g>
  </g>;
}

export default function CarArtwork() {
  return <svg className="car-artwork" viewBox="0 0 920 415" aria-hidden="true">
    <defs>
      <linearGradient id="paint" x1=".15" y1="0" x2=".55" y2="1">
        <stop stopColor="#e9e9b4"/><stop offset=".2" stopColor="#bfc477"/>
        <stop offset=".45" stopColor="#9ca65b"/><stop offset=".58" stopColor="#cbd08a"/>
        <stop offset=".8" stopColor="#828e48"/><stop offset="1" stopColor="#556331"/>
      </linearGradient>
      <linearGradient id="hood-paint" x1=".2" y1="0" x2=".7" y2="1">
        <stop stopColor="#f4efad"/><stop offset=".4" stopColor="#c4ca73"/><stop offset=".75" stopColor="#a9b15e"/><stop offset="1" stopColor="#e0dd90"/>
      </linearGradient>
      <linearGradient id="car-glass" x1=".1" y1="0" x2=".85" y2="1">
        <stop stopColor="#81969e"/><stop offset=".27" stopColor="#4f626c"/><stop offset=".6" stopColor="#25343d"/><stop offset="1" stopColor="#586971"/>
      </linearGradient>
      <linearGradient id="rim-metal" x1=".15" y1="0" x2=".8" y2="1">
        <stop stopColor="#f6f8f8"/><stop offset=".38" stopColor="#a3afb4"/><stop offset=".55" stopColor="#edf0ef"/><stop offset="1" stopColor="#77858c"/>
      </linearGradient>
      <radialGradient id="tire-shade"><stop stopColor="#58636a"/><stop offset=".75" stopColor="#283137"/><stop offset="1" stopColor="#1b2227"/></radialGradient>
      <pattern id="grille-mesh" width="14" height="8" patternUnits="userSpaceOnUse">
        <rect width="14" height="8" fill="#222a2d"/>
        <path d="M0 4l7-4 7 4-7 4z" fill="#30393d" stroke="#515c60" strokeWidth="1"/>
      </pattern>
      <radialGradient id="car-shadow"><stop stopColor="#18222b" stopOpacity=".65"/><stop offset="1" stopColor="#18222b" stopOpacity="0"/></radialGradient>
      <linearGradient id="car-shine">
        <stop stopColor="#fff" stopOpacity="0"/><stop offset=".5" stopColor="#fff" stopOpacity=".3"/><stop offset="1" stopColor="#fff" stopOpacity="0"/>
      </linearGradient>
      <clipPath id="car-paint-clip">
        <path d="M28 251q15-35 51-52l147-47 103-82q34-25 91-31l191-9q115-1 195 38l58 39q26 18 34 50l12 83-8 41-34 26-39 9-227 30-108 26-201 18-161-7-67-19-40-26-11-34z"/>
      </clipPath>
      <radialGradient id="headlamp-glow"><stop stopColor="#fff5c8" stopOpacity=".9"/><stop offset="1" stopColor="#fff5c8" stopOpacity="0"/></radialGradient>
      <linearGradient id="headlamp-beam" x1="1" x2="0" y1="0" y2="0">
        <stop stopColor="#fff3c4" stopOpacity=".65"/><stop offset="1" stopColor="#fff3c4" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <path className="headlamp-beam" d="M45 237L-170 202v104L45 254z" fill="url(#headlamp-beam)"/>
    <ellipse cx="459" cy="365" rx="445" ry="43" fill="url(#car-shadow)" transform="rotate(-5 459 365)"/>
    <path d="M28 251q15-35 51-52l147-47 103-82q34-25 91-31l191-9q115-1 195 38l58 39q26 18 34 50l12 83-8 41-34 26-39 9-227 30-108 26-201 18-161-7-67-19-40-26-11-34z" fill="url(#paint)" stroke="#68733b" strokeWidth="2"/>
    <path d="M223 154l107-84q30-23 88-30l188-10q105-1 190 35l60 39-210 15-237 40z" fill="url(#hood-paint)" stroke="#89934e" strokeWidth="2"/>
    <path d="M247 151l92-75q24-18 76-24l69-5-83 91z" fill="url(#car-glass)" stroke="#27343c" strokeWidth="5"/>
    <path d="M262 145l88-68 54-15 51-7-119 84z" fill="#a3b2b5" opacity=".24"/>
    <path d="M415 138l81-92 110-7q93-1 167 31l67 34-199 15z" fill="url(#car-glass)" stroke="#26343b" strokeWidth="5"/>
    <path d="M534 44l-49 89m128-92-17 81m94-69 19 60m43-44 31 39" fill="none" stroke="#26343c" strokeWidth="9"/>
    <path d="M546 49l-37 73 73-76zm82-1-19 64 64-57z" fill="#b1bdc0" opacity=".2"/>
    <path d="M30 229q72-47 196-74l184-17-100 71-160 47z" fill="url(#hood-paint)" stroke="#909b52" strokeWidth="2"/>
    <path d="M62 218l168-54 132-18-146 43z" fill="#f3ecae" opacity=".66"/>
    <path d="M122 235l133-57 110-25" fill="none" stroke="#f3edac" strokeWidth="3" opacity=".7"/>
    <path d="M308 210l105-70 231-20 196-16 34 17 21 50-20 90-74 30-323 61-170 12z" fill="url(#paint)" stroke="#829049" strokeWidth="2"/>
    <path d="M325 212l90-59 227-22 199-20 26 13-227 23-218 31z" fill="#e0df92" opacity=".8"/>
    <path d="M424 154l-7 161m111-172 3 167m108-180 14 151m94-161 23 137m65-144 20 116" fill="none" stroke="#778342" strokeWidth="2"/>
    <path d="M316 280l107-23 241-45 200-41-185 65-261 53-110 14z" fill="#e2de8b" opacity=".6"/>
    <path d="M309 318l115-24 260-53 190-49-49 51-150 43-254 53-113 13z" fill="#73833a" opacity=".6"/>
    <path d="M301 343l124-17 258-51 186-46-10 18-175 47-262 53-117 15z" fill="#c6c978"/>
    <g fill="#b8bf6d" stroke="#71813c" strokeWidth="2">
      <path d="M504 157l32-5 6 5-3 5-34 5-5-4z"/>
      <path d="M705 132l29-4 5 4-2 5-31 4-4-4z"/>
    </g>
    <path d="M366 146q13-15 34-17l19 6-3 14-31 8-17-3z" fill="url(#paint)" stroke="#718044" strokeWidth="2"/>
    <path d="M25 246l71-28 89 12 122-27-3 101-33 46-132 17-78-17-36-36z" fill="url(#paint)" stroke="#758141" strokeWidth="2"/>
    <path d="M41 250l62-21 84 11 105-28-18 62-82 39-94 5-51-31z" fill="url(#grille-mesh)" stroke="#30393a" strokeWidth="5"/>
    <path d="M27 237l69-25 42 7-20 14-76 19zM183 232l98-35 30-2-19 19-90 36-20-6z" fill="#dbe6e7" stroke="#69797d" strokeWidth="3"/>
    <path d="M193 238l87-32 18-5-14 13-81 30z" fill="#a8c2c8"/>
    <ellipse cx="143" cy="267" rx="18" ry="10" fill="url(#rim-metal)" stroke="#535e62" strokeWidth="2"/>
    <path d="M133 270l7-8 8 8m-13-4 16-3" fill="none" stroke="#596267" strokeWidth="2"/>
    <path d="M27 304l59 25 104-3 97-40-10 32-80 34-107 7-55-23z" fill="#859345" stroke="#697837" strokeWidth="2"/>
    <path d="M60 333l41 13 85-4 50-20-15 23-69 18-78-6z" fill="#283136"/>
    <path d="M95 303l61-2 3 18-62 3z" fill="#d4d9d4" stroke="#737f7d" strokeWidth="2"/>
    <path d="M867 126l22 12 9 32-17-4z" fill="#a64d40"/>
    <path d="M351 357q-1-82 67-94 63-10 84 73l-7 28zM749 305q1-69 52-78 53-7 70 58l-8 22z" fill="#283132"/>
    <Wheel x={422} y={337} scale={1.04}/>
    <Wheel x={805} y={286} scale={.8}/>
    <path d="M351 351q-1-77 66-88 62-10 83 71M750 299q1-62 51-71 49-6 68 54" fill="none" stroke="#657536" strokeWidth="6"/>
    <path d="M335 70q31-25 86-31l185-9q102-1 183 32" fill="none" stroke="#f2edab" strokeWidth="4"/>
    <path d="M458 36l11-16 13 13z" fill="#66743c"/>
    <g clipPath="url(#car-paint-clip)" pointerEvents="none">
      <rect className="car-shine" x="0" y="-40" width="110" height="470" fill="url(#car-shine)"/>
    </g>
    <ellipse className="headlamp-glow" cx="225" cy="235" rx="55" ry="25" fill="url(#headlamp-glow)"/>
    <ellipse className="headlamp-glow" cx="70" cy="238" rx="35" ry="17" fill="url(#headlamp-glow)"/>
  </svg>;
}
