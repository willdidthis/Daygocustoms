// GORE SETTINGS: every number of the wound and dismemberment system lives in this one file.
// Change a number, save, reload the page. (Distances in meters unless it says mm; times in seconds.)
window.GORE_CONFIG = {
  // ---- Settings menu → Gore. What each level allows, and its caps (past a cap the oldest one goes first)
  levels: {
    full: { on: true, dismember: true, inside: true, wounds: 24, pieces: 40, drops: 900, marks: 120, blood: 1 },
    reduced: { on: true, dismember: false, inside: false, wounds: 8, pieces: 0, drops: 200, marks: 30, blood: 0.45 },
    off: { on: false, dismember: false, inside: false, wounds: 0, pieces: 0, drops: 0, marks: 0, blood: 0 },
  },
  default: 'full',

  // ---- What each gun does to a body.
  // in / out: how big the hole is where it goes in and where it comes out (mm, radius). pen: how much body it goes through (cm).
  // sever: how much one hit loosens the part it lands on (a part comes off when that adds up to its `hold` below).
  // head: the same for the head, which bursts at its own `hold`. dmg: health it costs (of 100) by body part, close up.
  // full / none: full power up to this far, next to nothing from there on. tear: how fast repeated hits open one big wound.
  // face: the hole it makes in a head is that much wider. close: how much harder each pellet hits at arm's length (it wears off by `full`).
  // blood: how much comes out. push: how hard it shoves the body.
  guns: {
    pistol: { name: 'Pistol', in: 4.6, out: 7.5, pen: 26, sever: 5, head: 13, full: 25, none: 90, tear: 0.75, blood: 0.8, push: 0.8, dmg: { head: 120, torso: 36, gut: 33, arm: 16, leg: 21 } },
    smg: { name: 'Full-auto pistol (SMG)', in: 4.2, out: 6.5, pen: 20, sever: 6, head: 14, full: 15, none: 60, tear: 0.8, blood: 0.6, push: 0.6, dmg: { head: 95, torso: 25, gut: 23, arm: 11, leg: 15 } },
    ar: { name: 'Assault rifle', in: 5.2, face: 1.5, out: 17, pen: 45, sever: 17, head: 36, full: 90, none: 400, tear: 1.05, blood: 1.2, push: 1.1, dmg: { head: 160, torso: 42, gut: 39, arm: 20, leg: 26 } },
    ak: { name: 'AK', in: 5.8, face: 1.75, out: 21, pen: 50, sever: 22, head: 48, full: 70, none: 350, tear: 1.12, blood: 1.35, push: 1.35, dmg: { head: 180, torso: 50, gut: 47, arm: 24, leg: 31 } },
    shotgun: { name: 'Pump shotgun', in: 5.4, face: 1.3, close: 2.4, out: 8, pen: 17, sever: 27, head: 25, full: 4, none: 34, tear: 1.0, blood: 0.55, push: 0.55, dmg: { head: 40, torso: 18, gut: 17, arm: 9, leg: 10 } },
    // (the shotgun at 3 to 6 m, when enough of the load finds the head: need = pellets' worth. It takes a piece off instead of the whole head)
    gouge: { name: 'Pump shotgun', in: 41, face: 1, out: 27, pen: 40, sever: 0, head: 0, full: 9, none: 10, tear: 1.7, blood: 1.5, push: 0.55, need: 1.7, dmg: { head: 0, torso: 0, gut: 0, arm: 0, leg: 0 } },
    dmr: { name: 'Marksman rifle', in: 6, face: 2.3, out: 30, pen: 60, sever: 44, head: 90, full: 200, none: 900, tear: 1.2, blood: 1.6, push: 1.8, dmg: { head: 300, torso: 88, gut: 80, arm: 42, leg: 52 } },
    sniper: { name: 'Sniper rifle', in: 6.6, face: 2.6, out: 45, pen: 90, sever: 78, head: 190, full: 400, none: 1800, tear: 1.3, blood: 2.2, push: 2.8, dmg: { head: 500, torso: 180, gut: 150, arm: 78, leg: 92 } },
    minigun: { name: 'Minigun', in: 5.6, face: 1.7, out: 22, pen: 55, sever: 26, head: 60, full: 200, none: 700, tear: 1.15, blood: 1.2, push: 1.2, dmg: { head: 160, torso: 40, gut: 37, arm: 20, leg: 26 } },
    lmg: { name: 'Machine gun', in: 5.6, face: 1.7, out: 22, pen: 55, sever: 26, head: 60, full: 200, none: 700, tear: 1.15, blood: 1.3, push: 1.4, dmg: { head: 175, torso: 48, gut: 44, arm: 24, leg: 31 } },
    hmg: { name: 'Heavy machine gun', in: 10, out: 62, pen: 160, sever: 150, head: 400, full: 600, none: 2000, tear: 1.4, blood: 2.6, push: 4, dmg: { head: 900, torso: 320, gut: 290, arm: 150, leg: 180 } },
    cannon: { name: 'Cannon', in: 30, out: 75, pen: 200, sever: 400, head: 900, full: 900, none: 3000, tear: 1.5, blood: 3, push: 7, dmg: { head: 2000, torso: 1200, gut: 1200, arm: 600, leg: 700 } },
    knife: { name: 'Knife', slit: 1, in: 12, face: 1, out: 0, pen: 14, sever: 0, head: 0, full: 9, none: 10, tear: 0.4, blood: 0.9, push: 0.35, dmg: { head: 70, torso: 38, gut: 36, arm: 14, leg: 18 } },
  },

  // ---- The body. hold: how much `sever` it takes before the part comes off (0: it never does). cap: the widest a wound gets there (mm).
  // k: how much a hit there hurts, against the gun's own number for that part.
  zones: {
    skull: { hold: 100, cap: 46, k: 1 }, face: { hold: 100, cap: 40, k: 1 }, eyeL: { hold: 100, cap: 34, k: 1.2 }, eyeR: { hold: 100, cap: 34, k: 1.2 },
    earL: { hold: 100, cap: 26, k: 0.22 }, earR: { hold: 100, cap: 26, k: 0.22 }, neck: { hold: 105, cap: 34, k: 0.8 },
    lungL: { hold: 0, cap: 70, k: 1.3 }, lungR: { hold: 0, cap: 70, k: 1.3 }, heart: { hold: 0, cap: 70, k: 3 }, chest: { hold: 0, cap: 70, k: 1 }, belly: { hold: 0, cap: 78, k: 1 },
    upperArm: { hold: 88, cap: 36, k: 1 }, foreArm: { hold: 62, cap: 28, k: 0.9 }, hand: { hold: 44, cap: 18, k: 0.75 },
    thigh: { hold: 150, cap: 52, k: 1 }, shin: { hold: 88, cap: 36, k: 0.9 }, foot: { hold: 60, cap: 20, k: 0.75 },
  },

  // ---- Bleeding: soak: how far a stain spreads in cloth, against the size of its hole; soakTime: over how long; run: how far blood runs
  // down skin (m); runTime; drip: drops a second from a fresh wound; stop: how long until it has nearly stopped; pool: how wide it gets
  blood: { soak: 5.5, soakMin: 0.042, soakMax: 0.17, soakTime: 14, run: 0.24, runTime: 11, drip: 5, stop: 38, pool: 0.85, poolTime: 30, dry: 90 },

  // ---- Being hit
  headSurvive: 0.02, // a pistol to the head: this share live through it
  eyeSurvive: 0.35,
  lung: { bleed: 1.2, cough: 3.2 }, // (how fast a hit lung takes you down; seconds between coughs)
  limbShock: 36, // health an arm or a leg coming off costs, at most, at once
  stumpBleed: 0.9, // …and how hard it bleeds after
  bleedOut: 1, // how fast all bleeding kills (0: never)
  // the knife. dmg: health, by where it goes in (it's taken when the blade comes out); bleed: health a second right after, dying away over `fade` seconds;
  // hold / out: how long it stays in and takes to come out (seconds); reach: how far off somebody can be (m); zombie: what a stab does to one
  stab: { dmg: { neck: 100, heart: 100, lung: 58, chest: 46, belly: 48, arm: 14, hand: 10, leg: 22, foot: 12 }, bleed: { body: 1.7, leg: 1.1, arm: 0.5 }, fade: 14, hold: 0.42, out: 0.17, reach: 1.9, zombie: 95 },
  bystanders: { see: 22, hear: 45, brave: 0.25, aim: 0.085 }, // who notices, the share who fight back, and how wide they shoot (radians)

  // ---- Pieces that come off: how long they stay, how much they bleed, how hard they're thrown
  pieces: { life: 90, fade: 4, bleed: 7, fling: 1.6 },

  // ---- Sound. pitch: how much each play varies (0.07: up to 7% higher or lower). gore, voice: meters away at which it's half as loud.
  // max: how many of these play at once. guns: how loud each gun is. carry: meters away at which its shot is half as loud
  sound: {
    pitch: 0.07, gore: 11, voice: 15, max: 28,
    guns:  { pistol: 0.8, ar: 0.95, ak: 1, shotgun: 1.1, dmr: 1.05, sniper: 1.2, lmg: 0.95, hmg: 1.15, mini: 0.7, auto: 1.25, cannon: 1.5, quiet: 0.42 },
    carry: { pistol: 42, ar: 58, ak: 62, shotgun: 58, dmr: 75, sniper: 95, lmg: 62, hmg: 90, mini: 58, auto: 110, cannon: 170, quiet: 7 },
  },
};
