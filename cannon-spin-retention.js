/* Cannon Spin Retention data. Source: Work/Lab/Spin-RPM/cannon-spin-retention.json (interval-based Holds rule applied Nov 17 2026).
   "keys" are the paddle-database rows ("Company||Paddle") each result applies to; results carried across shapes are
   named in "note". Loss is positive for spin lost, negative for spin gained. Published results are never recomputed. */
window.CANNON_SPIN={
 "meta": {
  "updated": "2026-12-22",
  "ball": "LT Pro 48",
  "inboundMph": 60,
  "wearMph": 70,
  "wearImpacts": 100,
  "shotsPerPhase": 10,
  "cuts": [
   12,
   20
  ],
  "count": 62,
  "verdictRules": {
   "Measurable gain": "ciHi < 0",
   "Holds": "ciLo <= 0 and ciHi <= 12",
   "Moderate loss": "fails Holds and loss < 20",
   "Heavy loss": "loss >= 20"
  },
  "confidenceRule": "95% interval vs the 0% and 20% reference lines: high = within one zone, medium = spans two, low = spans all three. For Holds, gain and 0-20% loss count as one zone.",
  "gritTypes": [
   "raw carbon fiber (peel-ply)",
   "coated peel-ply",
   "grit-infused peel-ply",
   "bonded grit particles",
   "friction-based, rubber-like surface"
  ]
 },
 "rows": [
  {
   "name": "PAKLE Fuse",
   "keys": [
    "PAKLE||Fuse"
   ],
   "loss": 33.8,
   "band": "Heavy loss",
   "conf": "high",
   "ciLo": 26.5,
   "ciHi": 41.1,
   "newRpm": 2103.4,
   "wornRpm": 1392.7,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": "DuraSpin",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Selkirk OMNI",
   "keys": [
    "Selkirk||OMNI Elongated",
    "Selkirk||OMNI Widebody"
   ],
   "loss": 33.5,
   "band": "Heavy loss",
   "conf": "high",
   "ciLo": 25.4,
   "ciHi": 41.5,
   "newRpm": 2002.9,
   "wornRpm": 1332.8,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Elongated shape tested.",
   "grit": {
    "name": "Infinigrit",
    "type": "bonded grit particles",
    "particle": null
   }
  },
  {
   "name": "Pickle Poppers Pop N Treasure",
   "keys": [
    "Pickle Poppers||Pop N Treasure Elongated"
   ],
   "loss": 32.8,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 16.3,
   "ciHi": 49.4,
   "newRpm": 1651.2,
   "wornRpm": 1108.9,
   "nNew": 10,
   "nWorn": 9,
   "note": "Tested shape not recorded. Elongated is the only shape in the database.",
   "grit": {
    "name": "EVERGRIT",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide",
    "star": "Same name as Vatic's EverGrit, but different brand and different grit."
   }
  },
  {
   "name": "Pickleball Apes Zen S+",
   "keys": [
    "Pickleball Apes||Zen S+"
   ],
   "loss": 31.2,
   "band": "Heavy loss",
   "conf": "high",
   "ciLo": 23.6,
   "ciHi": 38.8,
   "newRpm": 2415,
   "wornRpm": 1661.5,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": "SilverBack Grit",
    "type": "coated peel-ply",
    "particle": null
   }
  },
  {
   "name": "Enhance MPP Turbo",
   "keys": [
    "Enhance||MPP Turbo",
    "Enhance||MPP Turbo Hybrid",
    "Enhance||MPP Turbo Widebody"
   ],
   "loss": 30.5,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 19.5,
   "ciHi": 41.4,
   "newRpm": 2050.3,
   "wornRpm": 1425.4,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes.",
   "grit": {
    "name": "ArmorGrit (version 1)",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Scoop Sidewinder F2E",
   "keys": [
    "Scoop||Sidewinder F2E"
   ],
   "loss": 26.6,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 16.9,
   "ciHi": 36.4,
   "newRpm": 1505.1,
   "wornRpm": 1104.1,
   "nNew": 7,
   "nWorn": 6,
   "note": "",
   "grit": {
    "name": "DEF-Grit",
    "type": "coated peel-ply",
    "particle": null
   }
  },
  {
   "name": "Element 6 Ignis",
   "keys": [
    "Element 6||Ignis"
   ],
   "loss": 26,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 14.7,
   "ciHi": 37.2,
   "newRpm": 2616.9,
   "wornRpm": 1937.8,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": null,
    "type": "raw carbon fiber (peel-ply)",
    "particle": null
   }
  },
  {
   "name": "Engage Axiom",
   "keys": [
    "Engage||Axiom"
   ],
   "loss": 25.4,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 15.6,
   "ciHi": 35.2,
   "newRpm": 2168.1,
   "wornRpm": 1617.8,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": null,
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Mark unMARKed 2026",
   "keys": [
    "Mark||unMARKed 2026"
   ],
   "loss": 24.8,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 15.3,
   "ciHi": 34.2,
   "newRpm": 2610.5,
   "wornRpm": 1964.4,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": "VelosiGrit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Proton Series 3-Project Flamingo",
   "keys": [
    "Proton||Series 3-Project Flamingo"
   ],
   "loss": 24.4,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 16.1,
   "ciHi": 32.7,
   "newRpm": 1943.3,
   "wornRpm": 1468.5,
   "nNew": 10,
   "nWorn": 9,
   "note": "",
   "grit": {
    "name": null,
    "type": "raw carbon fiber (peel-ply)",
    "particle": null
   }
  },
  {
   "name": "Bread & Butter Loco",
   "keys": [
    "Bread & Butter||Loco Elongated",
    "Bread & Butter||Loco Hybrid",
    "Bread & Butter||Loco Standard"
   ],
   "loss": 24.3,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 11.7,
   "ciHi": 37,
   "newRpm": 1788,
   "wornRpm": 1352.9,
   "nNew": 7,
   "nWorn": 8,
   "note": "All shapes. Hybrid shape tested.",
   "grit": {
    "name": null,
    "type": "raw carbon fiber (peel-ply)",
    "particle": null
   }
  },
  {
   "name": "Ascend Sonic",
   "keys": [
    "Ascend||Sonic"
   ],
   "loss": 23.3,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 17.2,
   "ciHi": 29.5,
   "newRpm": 2090.3,
   "wornRpm": 1602.4,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": null,
    "type": "raw carbon fiber (peel-ply)",
    "particle": null
   }
  },
  {
   "name": "Wika Next-X",
   "keys": [
    "Wika||Next-X"
   ],
   "loss": 23.2,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 12,
   "ciHi": 34.4,
   "newRpm": 2070.7,
   "wornRpm": 1590.4,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": "W-S|GRIT",
    "type": "grit-infused peel-ply",
    "particle": "glass"
   }
  },
  {
   "name": "Luzz Glider 2026",
   "keys": [
    "Luzz||Glider 2026"
   ],
   "loss": 22.7,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 14.8,
   "ciHi": 30.6,
   "newRpm": 1790.9,
   "wornRpm": 1384.7,
   "nNew": 6,
   "nWorn": 7,
   "note": "",
   "grit": {
    "name": "984-Aero Grit",
    "type": "coated peel-ply",
    "particle": null
   }
  },
  {
   "name": "JOOLA Pro V",
   "keys": [
    "JOOLA||Perseus Pro V 16mm",
    "JOOLA||Kosmos Pro V"
   ],
   "loss": 22.1,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 13,
   "ciHi": 31.3,
   "newRpm": 1473.1,
   "wornRpm": 1147,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Perseus shape tested.",
   "grit": {
    "name": null,
    "type": "raw carbon fiber (peel-ply)",
    "particle": null
   }
  },
  {
   "name": "Speedup Tide",
   "keys": [
    "Speedup||Tide 14H",
    "Speedup||Tide 14L",
    "Speedup||Tide 14S"
   ],
   "loss": 21.7,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 12.5,
   "ciHi": 30.8,
   "newRpm": 1687.3,
   "wornRpm": 1321.6,
   "nNew": 9,
   "nWorn": 10,
   "note": "All shapes. Widebody shape tested.",
   "grit": {
    "name": null,
    "type": "raw carbon fiber (peel-ply)",
    "particle": null
   }
  },
  {
   "name": "11SIX24 Power",
   "keys": [
    "11SIX24||Hurache-X Power",
    "11SIX24||Pegasus Power",
    "11SIX24||Vapor Power"
   ],
   "loss": 21.6,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 9.6,
   "ciHi": 33.6,
   "newRpm": 1493.4,
   "wornRpm": 1170.9,
   "nNew": 10,
   "nWorn": 9,
   "note": "All shapes. Pegasus shape tested.",
   "grit": {
    "name": null,
    "type": "raw carbon fiber (peel-ply)",
    "particle": null
   }
  },
  {
   "name": "Warping Point Sophon",
   "keys": [
    "Warping Point||Sophon"
   ],
   "loss": 20.3,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 11.3,
   "ciHi": 29.2,
   "newRpm": 1717.2,
   "wornRpm": 1369.2,
   "nNew": 9,
   "nWorn": 9,
   "note": "",
   "grit": {
    "name": "Aero Fusion",
    "type": "coated peel-ply",
    "particle": null
   }
  },
  {
   "name": "Revolin ARC",
   "keys": [
    "Revolin||ARC Elongated",
    "Revolin||ARC Hybrid"
   ],
   "loss": 19.8,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 12.9,
   "ciHi": 26.7,
   "newRpm": 1794.7,
   "wornRpm": 1438.8,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Hybrid shape tested.",
   "grit": {
    "name": "TerraGrit",
    "type": "coated peel-ply",
    "particle": null
   }
  },
  {
   "name": "Luzz Inferno Frozen",
   "keys": [
    "Luzz||Inferno Frozen"
   ],
   "loss": 19.6,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 12.2,
   "ciHi": 27,
   "newRpm": 1454.9,
   "wornRpm": 1169.5,
   "nNew": 9,
   "nWorn": 10,
   "note": ""
  },
  {
   "name": "Thrive Ignite Pro",
   "keys": [
    "Thrive||Ignite Pro Hybrid",
    "Thrive||Ignite Pro Elongated",
    "Thrive||Ignite Pro Elongated Arc"
   ],
   "loss": 17.8,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 10,
   "ciHi": 25.7,
   "newRpm": 1688.5,
   "wornRpm": 1387.2,
   "nNew": 8,
   "nWorn": 7,
   "note": "All shapes. Hybrid shape tested.",
   "grit": {
    "name": "Clear Fusion Grit",
    "type": "coated peel-ply",
    "particle": null
   }
  },
  {
   "name": "Engage X2 Elongated",
   "keys": [
    "Engage||X2 Elongated"
   ],
   "loss": 17,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 7.5,
   "ciHi": 26.6,
   "newRpm": 2599.6,
   "wornRpm": 2157.1,
   "nNew": 7,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": "Micro Weave",
    "type": "coated peel-ply",
    "particle": null
   }
  },
  {
   "name": "Gearbox GX2 Power",
   "keys": [
    "Gearbox||GX2 Power Elongated",
    "Gearbox||GX2 Power Hybrid"
   ],
   "loss": 16.7,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 5.4,
   "ciHi": 28,
   "newRpm": 2505.2,
   "wornRpm": 2086.6,
   "nNew": 9,
   "nWorn": 9,
   "note": "All shapes.",
   "grit": {
    "name": null,
    "type": "raw carbon fiber (peel-ply)",
    "particle": null
   }
  },
  {
   "name": "Ronbus Tenon",
   "keys": [
    "Ronbus||Tenon R1.16",
    "Ronbus||Tenon R2.16",
    "Ronbus||Tenon R3.16",
    "Ronbus||Tenon R4.16"
   ],
   "loss": 16.6,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 2.6,
   "ciHi": 30.7,
   "newRpm": 1708.2,
   "wornRpm": 1424,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. R1 shape tested.",
   "grit": {
    "name": "NanoBond",
    "type": "coated peel-ply",
    "particle": null
   }
  },
  {
   "name": "Selkirk Boomstik ST, Unit 2",
   "keys": [],
   "loss": 16.6,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 10.4,
   "ciHi": 22.7,
   "newRpm": 2697.3,
   "wornRpm": 2250.5,
   "nNew": 10,
   "nWorn": 10,
   "note": "Elongated shape tested. Extended wear test: first 10 shots compared with the 10 shots after 100 impacts.",
   "grit": {
    "name": "InfiniGrit Ultra",
    "type": "bonded grit particles",
    "particle": null
   },
   "dbKey": "Selkirk||LABS Project Boomstik ST – Elongated"
  },
  {
   "name": "Chorus CODA Harmony Grit",
   "keys": [
    "Chorus||CODA Harmony Grit S",
    "Chorus||CODA Harmony Grit E",
    "Chorus||CODA Harmony Grit H"
   ],
   "loss": 15.1,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 8.2,
   "ciHi": 22,
   "newRpm": 1661.4,
   "wornRpm": 1410.6,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Widebody tested.",
   "grit": {
    "name": "Harmony Grit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Aireo Cyclone Elongated",
   "keys": [
    "Aireo||Cyclone Elongated"
   ],
   "loss": 14.6,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 6.9,
   "ciHi": 22.2,
   "newRpm": 1729.6,
   "wornRpm": 1477.6,
   "nNew": 9,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": "NanoGraph",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "JOOLA Power FX",
   "keys": [
    "JOOLA||Power FX"
   ],
   "loss": 14.5,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 7.3,
   "ciHi": 21.7,
   "newRpm": 1889.5,
   "wornRpm": 1615.5,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": null,
    "type": "coated peel-ply",
    "particle": null
   }
  },
  {
   "name": "Spartus Spitfire",
   "keys": [
    "Spartus||Spitfire Elongated",
    "Spartus||Spitfire Widebody"
   ],
   "loss": 14.1,
   "band": "Moderate loss",
   "conf": "high",
   "ciLo": 9.4,
   "ciHi": 18.8,
   "newRpm": 2477.1,
   "wornRpm": 2127.5,
   "nNew": 10,
   "nWorn": 9,
   "note": "All shapes. Elongated shape tested.",
   "grit": {
    "name": "PermaGritNano",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Wika QD Fire 2",
   "keys": [
    "Wika||QD Fire 2"
   ],
   "loss": 12.8,
   "band": "Moderate loss",
   "conf": "high",
   "ciLo": 6.6,
   "ciHi": 18.9,
   "newRpm": 1886.4,
   "wornRpm": 1645.6,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": null,
    "type": "coated peel-ply",
    "particle": null
   }
  },
  {
   "name": "Six Zero Boulder Opal",
   "keys": [
    "Six Zero||Boulder Opal"
   ],
   "loss": 12.4,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 3.7,
   "ciHi": 21.1,
   "newRpm": 1719.7,
   "wornRpm": 1506.2,
   "nNew": 10,
   "nWorn": 9,
   "note": "",
   "grit": {
    "name": "SharkSkin",
    "type": "coated peel-ply",
    "particle": null
   }
  },
  {
   "name": "Gearbox Pressure X 8M & 8E",
   "keys": [
    "Gearbox||Pressure X 8M Elongated",
    "Gearbox||Pressure X 8E Elongated",
    "Gearbox||Pressure X 8M Hybrid",
    "Gearbox||Pressure X 8E Hybrid"
   ],
   "loss": 9.4,
   "band": "Moderate loss",
   "conf": "high",
   "ciLo": 2.9,
   "ciHi": 15.9,
   "newRpm": 1806.5,
   "wornRpm": 1636.5,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Elongated shape tested.",
   "grit": {
    "name": "SpinLock",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Luzz Pro 4 Inferno 2",
   "keys": [
    "Luzz||Pro 4 Inferno 2"
   ],
   "loss": 9,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": -1.4,
   "ciHi": 19.5,
   "newRpm": 1941.1,
   "wornRpm": 1765.4,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": "AERO-GREEN·SiC",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Selkirk LABS Project Boomstik ST",
   "keys": [
    "Selkirk||LABS Project Boomstik ST – Elongated"
   ],
   "loss": 7,
   "band": "Moderate loss",
   "conf": "high",
   "ciLo": 0.4,
   "ciHi": 13.6,
   "newRpm": 2479.7,
   "wornRpm": 2305.5,
   "nNew": 10,
   "nWorn": 10,
   "note": "Elongated shape tested.",
   "grit": {
    "name": "InfiniGrit Ultra",
    "type": "bonded grit particles",
    "particle": null
   }
  },
  {
   "name": "Honolulu J2CR Blue Grit",
   "keys": [
    "Honolulu Pickleball Co.||J2CR Long Handle Blue Grit"
   ],
   "loss": 4.9,
   "band": "Holds",
   "conf": "high",
   "ciLo": -0.4,
   "ciHi": 10.3,
   "newRpm": 2076.1,
   "wornRpm": 1973.8,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": "Crystal Blue Endurance Grit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Pickle Poppers Pop N Rush",
   "keys": [
    "Pickle Poppers||Pop N Rush Elongated"
   ],
   "loss": 4.4,
   "band": "Holds",
   "conf": "high",
   "ciLo": -1.4,
   "ciHi": 10.3,
   "newRpm": 2518.7,
   "wornRpm": 2407.6,
   "nNew": 10,
   "nWorn": 10,
   "note": "Elongated shape tested.",
   "grit": {
    "name": "MagmaGrit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "RPM Jade Elongated 16",
   "keys": [
    "RPM||Jade Elongated 16"
   ],
   "loss": 3.8,
   "band": "Holds",
   "conf": "high",
   "ciLo": -1,
   "ciHi": 8.6,
   "newRpm": 2879,
   "wornRpm": 2769.6,
   "nNew": 9,
   "nWorn": 9,
   "note": "",
   "grit": {
    "name": "SICmatrix",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Enhance MPP Echo",
   "keys": [
    "Enhance||MPP Echo Elongated",
    "Enhance||MPP Echo Hybrid",
    "Enhance||MPP Echo Widebody"
   ],
   "loss": 2.7,
   "band": "Holds",
   "conf": "high",
   "ciLo": -4.4,
   "ciHi": 9.9,
   "newRpm": 2156.1,
   "wornRpm": 2097.0,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Widebody shape tested.",
   "grit": {
    "name": "ArmorGrit+",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "11SIX24 Power 2",
   "keys": [
    "11SIX24||Hurache-X Power 2",
    "11SIX24||Pegasus Power 2",
    "11SIX24||Vapor Power 2"
   ],
   "loss": 0.3,
   "band": "Holds",
   "conf": "not rated",
   "ciLo": null,
   "ciHi": null,
   "newRpm": null,
   "wornRpm": null,
   "nNew": null,
   "nWorn": null,
   "note": "Hurache-X, Pegasus and Vapor shapes. Vapor shape tested.",
   "grit": {
    "name": "HexGrit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Volair CMD",
   "keys": [
    "Volair||CMD EL",
    "Volair||CMD HYB",
    "Volair||CMD WB"
   ],
   "loss": 0,
   "band": "Holds",
   "conf": "high",
   "ciLo": -4.8,
   "ciHi": 4.7,
   "newRpm": 2078.2,
   "wornRpm": 2079.1,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Hybrid shape tested.",
   "grit": {
    "name": "HexGrit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Six Zero Coral Pro",
   "keys": [
    "Six Zero||Coral Pro-Elongated",
    "Six Zero||Coral Pro-Hybrid",
    "Six Zero||Coral Pro-Widebody"
   ],
   "loss": -0.7,
   "band": "Holds",
   "conf": "high",
   "ciLo": -7.1,
   "ciHi": 5.7,
   "newRpm": 1883.3,
   "wornRpm": 1896.2,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Widebody tested.",
   "grit": {
    "name": "Double Diamond Tough Grit",
    "type": "grit-infused peel-ply",
    "particle": "industrial diamond dust"
   }
  },
  {
   "name": "Spartus P1",
   "keys": [
    "Spartus||P1 Hybrid",
    "Spartus||P1 Standard"
   ],
   "loss": -0.9,
   "band": "Holds",
   "conf": "high",
   "ciLo": -12.7,
   "ciHi": 11,
   "newRpm": 2215,
   "wornRpm": 2233.9,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Hybrid shape tested.",
   "grit": {
    "name": "PermaGrit",
    "type": "bonded grit particles",
    "particle": null
   }
  },
  {
   "name": "Gherkin Draco OP",
   "keys": [
    "Gherkin||Draco OP Elongated",
    "Gherkin||Draco OP Hybrid",
    "Gherkin||Draco OP Widebody"
   ],
   "loss": -1.1,
   "band": "Holds",
   "conf": "high",
   "ciLo": -9.5,
   "ciHi": 7.3,
   "newRpm": 1736.5,
   "wornRpm": 1755.5,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Widebody shape tested.",
   "grit": {
    "name": "GripNotGrit",
    "type": "friction-based, rubber-like surface",
    "particle": null
   }
  },
  {
   "name": "Luzz Cannon XPP",
   "keys": [
    "Luzz||Cannon XPP"
   ],
   "loss": -1.9,
   "band": "Holds",
   "conf": "high",
   "ciLo": -8,
   "ciHi": 4.1,
   "newRpm": 2476.2,
   "wornRpm": 2523.7,
   "nNew": 10,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": null,
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Luzz Cannon XPP, Unit 2",
   "keys": [],
   "loss": 2,
   "band": "Holds",
   "conf": "high",
   "ciLo": -3,
   "ciHi": 7,
   "newRpm": 2504.8,
   "wornRpm": 2454.9,
   "nNew": 10,
   "nWorn": 10,
   "note": "Extended wear test: first 10 shots compared with the 10 shots after 100 impacts.",
   "grit": {
    "name": null,
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   },
   "dbKey": "Luzz||Cannon XPP"
  },
  {
   "name": "Honolulu Pickleball Co. Blue Grit",
   "keys": [
    "Honolulu Pickleball Co.||J6CR Blue Grit"
   ],
   "loss": -3,
   "band": "Holds",
   "conf": "high",
   "ciLo": -10.7,
   "ciHi": 4.6,
   "newRpm": 2535.3,
   "wornRpm": 2612.6,
   "nNew": 8,
   "nWorn": 10,
   "note": "Other Blue Grit shapes. J3CR shape tested.",
   "grit": {
    "name": "Crystal Blue Endurance Grit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Honolulu J3CR Blue Grit",
   "keys": [
    "Honolulu Pickleball Co.||J3CR Blue Grit"
   ],
   "loss": -3,
   "band": "Holds",
   "conf": "high",
   "ciLo": -10.7,
   "ciHi": 4.6,
   "newRpm": 2535.3,
   "wornRpm": 2612.6,
   "nNew": 8,
   "nWorn": 10,
   "note": "",
   "grit": {
    "name": "Crystal Blue Endurance Grit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "11SIX24 Jelly Bean 2",
   "keys": [
    "11SIX24||Hurache-X Jelly Bean 2",
    "11SIX24||Pegasus Jelly Bean 2",
    "11SIX24||Ultré Jelly Bean 2",
    "11SIX24||Vapor Jelly Bean 2"
   ],
   "loss": -3.7,
   "band": "Holds",
   "conf": "high",
   "ciLo": -10.9,
   "ciHi": 3.5,
   "newRpm": 2349.9,
   "wornRpm": 2437.1,
   "nNew": 6,
   "nWorn": 10,
   "note": "All shapes. Pegasus shape tested.",
   "grit": {
    "name": "HexGrit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Honolulu J6CR M105 Blue Grit",
   "keys": [
    "Honolulu Pickleball Co.||J6CR M105 Blue Grit",
    "Honolulu Pickleball Co.||J2CR M105 Blue Grit"
   ],
   "loss": -4.2,
   "band": "Holds",
   "conf": "high",
   "ciLo": -10.7,
   "ciHi": 2.3,
   "newRpm": 2061,
   "wornRpm": 2147.2,
   "nNew": 10,
   "nWorn": 10,
   "note": "All M105 shapes. J6CR shape tested.",
   "grit": {
    "name": "Crystal Blue Endurance Grit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Vatic Pro V-Sol Tour",
   "keys": [
    "Vatic Pro||V-Sol Tour Bloom",
    "Vatic Pro||V-Sol Tour Elongated",
    "Vatic Pro||V-Sol Tour Flash",
    "Vatic Pro||V-Sol Tour Flash FT"
   ],
   "loss": -4.7,
   "band": "Holds",
   "conf": "high",
   "ciLo": -10.7,
   "ciHi": 1.2,
   "newRpm": 2226.9,
   "wornRpm": 2331.9,
   "nNew": 10,
   "nWorn": 10,
   "note": "All V-Sol Tour shapes. Bloom shape tested. EverGrit version 2.",
   "grit": {
    "name": "EverGrit (v2)",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Neonic NeoGrit FLX",
   "keys": [
    "Neonic||NeoGrit Frost FLX",
    "Neonic||NeoGrit Swift FLX"
   ],
   "loss": -6.8,
   "band": "Holds",
   "conf": "high",
   "ciLo": -14.1,
   "ciHi": 0.5,
   "newRpm": 2048.3,
   "wornRpm": 2187.4,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Hybrid (Frost FLX) shape tested.",
   "grit": {
    "name": "NeoGrit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Bread & Butter Loco 2",
   "keys": [
    "Bread & Butter||Loco 2 Elongated",
    "Bread & Butter||Loco 2 Hybrid"
   ],
   "loss": -7.6,
   "band": "Measurable gain",
   "conf": "high",
   "ciLo": -14.3,
   "ciHi": -0.8,
   "newRpm": 2008.9,
   "wornRpm": 2160.7,
   "nNew": 9,
   "nWorn": 10,
   "note": "All shapes. Hybrid shape tested.",
   "grit": {
    "name": "Space Dust Grit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Holbrook Fuze VantaGrit",
   "keys": [
    "Holbrook||Fuze VantaGrit Elongated",
    "Holbrook||Fuze VantaGrit Hybrid"
   ],
   "loss": 27.1,
   "band": "Heavy loss",
   "conf": "medium",
   "ciLo": 16,
   "ciHi": 38.1,
   "newRpm": 1729.8,
   "wornRpm": 1261.2,
   "nNew": 10,
   "nWorn": 10,
   "note": "Both VantaGrit shapes. Hybrid shape tested. Production unit.",
   "grit": {
    "name": "VantaGrit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "11SIX24 Ultré Power 2",
   "keys": [
    "11SIX24||Ultré Power 2"
   ],
   "loss": -2.5,
   "band": "Holds",
   "conf": "high",
   "ciLo": -6.6,
   "ciHi": 1.6,
   "newRpm": 2265.0,
   "wornRpm": 2322.4,
   "nNew": 10,
   "nWorn": 10,
   "note": "Ultré shape tested.",
   "grit": {
    "name": "HexGrit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Franklin WHIP",
   "keys": [
    "Franklin||WHIP 14mm Elongated",
    "Franklin||WHIP 14mm Hybrid",
    "Franklin||WHIP 16mm Elongated"
   ],
   "loss": -4.2,
   "band": "Holds",
   "conf": "high",
   "ciLo": -9.9,
   "ciHi": 1.4,
   "newRpm": 2048.3,
   "wornRpm": 2134.8,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Hybrid shape tested.",
   "grit": {
    "name": "GritLock",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Friday Aura Pro Tour",
   "keys": [
    "Friday||Aura Pro Tour MPP",
    "Friday||Aura Pro Tour EPP"
   ],
   "loss": 2.8,
   "band": "Holds",
   "conf": "high",
   "ciLo": -2.2,
   "ciHi": 7.7,
   "newRpm": 2649.8,
   "wornRpm": 2576.6,
   "nNew": 10,
   "nWorn": 10,
   "note": "MPP version tested. Applied to the EPP version.",
   "grit": {
    "name": null,
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Gearbox GBX Power V2",
   "keys": [
    "Gearbox||GBX Power V2"
   ],
   "loss": 15.3,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 9.8,
   "ciHi": 20.9,
   "newRpm": 2112.8,
   "wornRpm": 1788.5,
   "nNew": 10,
   "nWorn": 10,
   "note": "Flat Top shape tested.",
   "grit": {
    "name": "SpinLock",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Selkirk Boomstik ST, Unit 3",
   "keys": [],
   "loss": 13.7,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": 7.0,
   "ciHi": 20.3,
   "newRpm": 2348.3,
   "wornRpm": 2027.7,
   "nNew": 10,
   "nWorn": 10,
   "note": "Elongated shape tested. Third unit, new Red surface.",
   "grit": {
    "name": "InfiniGrit Ultra",
    "type": "bonded grit particles",
    "particle": null
   },
   "dbKey": "Selkirk||LABS Project Boomstik ST – Elongated"
  },
  {
   "name": "Aireo Cyclone GrabTech",
   "keys": [
    "Aireo||Cyclone GrabTech Elongated",
    "Aireo||Cyclone GrabTech Hybrid"
   ],
   "loss": 0.9,
   "band": "Holds",
   "conf": "high",
   "ciLo": -4.7,
   "ciHi": 6.6,
   "newRpm": 2490.0,
   "wornRpm": 2467.0,
   "nNew": 10,
   "nWorn": 10,
   "note": "All shapes. Hybrid shape tested.",
   "grit": {
    "name": "GrabTech",
    "type": null,
    "particle": null
   }
  },
  {
   "name": "Luzz Inferno 2 M3",
   "keys": [
    "Luzz||Inferno 2 M3",
    "Luzz||Inferno 2 M3 Tama"
   ],
   "loss": 4.8,
   "band": "Holds",
   "conf": "high",
   "ciLo": -1.1,
   "ciHi": 10.8,
   "newRpm": 2413.3,
   "wornRpm": 2296.5,
   "nNew": 10,
   "nWorn": 10,
   "note": "Includes the Tama variant.",
   "grit": {
    "name": "AERO-GREEN·SiC",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  },
  {
   "name": "Ronbus Refoam V2",
   "keys": [
    "Ronbus||Refoam 2 R3.16"
   ],
   "loss": 5.3,
   "band": "Moderate loss",
   "conf": "medium",
   "ciLo": -4.2,
   "ciHi": 14.9,
   "newRpm": 2166.1,
   "wornRpm": 2050.6,
   "nNew": 10,
   "nWorn": 10,
   "note": "R3.16 shape tested. Does not apply to Refoam V1.",
   "grit": {
    "name": "NanoBond II",
    "type": "friction-based, rubber-like surface",
    "particle": null
   }
  },
  {
   "name": "Thrive Fury 2",
   "keys": [
    "Thrive||Fury 2"
   ],
   "loss": 11.2,
   "band": "Moderate loss",
   "conf": "high",
   "ciLo": 2.6,
   "ciHi": 19.9,
   "newRpm": 2072.6,
   "wornRpm": 1840.1,
   "nNew": 10,
   "nWorn": 10,
   "note": "Elongated shape tested.",
   "grit": {
    "name": "Durable Grit",
    "type": "grit-infused peel-ply",
    "particle": "silicon carbide"
   }
  }
 ]
};
