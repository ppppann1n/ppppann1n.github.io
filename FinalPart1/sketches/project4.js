/*
Leopard Clock - by Ann Pan
original sketch on OpenProcessing: https://openprocessing.org/sketch/3025318

changed for the website (with help from Claude, Anthropic AI):
only the first lines of setup(), so the canvas goes inside <div id="p5canvas"> on project4.html
(same way as the class 14 demo)
*/

let leopards = [];    // location 6 leopard prints/10s
let dots = [];        // location 60 polka dot/1s
let dotSize = 18;     // dotsize
let dark = false;     // false = white，true = black

// leopard colors
let palette = [ "#39FF14", "#0034FF",  "#8338EC",
  "#FF00FF",  "#00FFFF", "#FF0080",  "#06FFA5",
  "#C6FF33"
];

function setup() {
  let cnv = createCanvas(400, 400);
  cnv.parent('p5canvas');
  angleMode(DEGREES);

  // 6 lp
  while (leopards.length < 6) {
    let px = random(40, width - 40);
    let py = random(40, height - 40);//range

    let place = true;
    for (let L of leopards) {
      if (dist(px, py, L.x, L.y) < 90) place = false; //dist >90
    }
    if (place == true) {
      leopards.push({ x: px, y: py, rot: random(360), col: random(palette) });
    }
  }

  // 60dots
  while (dots.length < 60) {
    let px = random(12, width - 12);//range
    let py = random(12, height - 12);

    let place = true;



	  //never cover the lp
    for (let L of leopards) {
      if (dist(px, py, L.x, L.y) < 42) place = false;
    }


	  // never existed dots
    for (let d of dots) {
      if (dist(px, py, d.x, d.y) < dotSize + 4) place = false;
    }
    if (place) dots.push({ x: px, y: py });
  }
}

function draw() {

  let bg = 255;
  let ink = 0;
  if (dark) {
    bg = 0;
    ink = 255;
  }

  background(bg);
  let s = second();

  // lp time
  for (let i = 0; i < 6; i++) {
    let start = i * 10;
    if (s >= start + 5) {
      let filled = s >= start + 10;
      let L = leopards[i];
      drawLeopard(L.x, L.y, L.rot, filled, L.col, ink);
    }
  }

  // dot time
  noStroke();
  fill(ink);
  for (let i = 0; i < s; i++) {
    circle(dots[i].x, dots[i].y, dotSize);
  }
}



//dark mode switch
function mousePressed() {
  dark = !dark;
}

// lp shape
function drawLeopard(x, y, rot, filled, col, ink) {
  push();
  translate(x, y);
  rotate(rot);

  if (filled) {
    noStroke();
    fill(col);
    ellipse(0, 0, 34, 26);
  }

  noFill();
  stroke(ink);
  strokeWeight(9);
  strokeCap(ROUND); // rounded line edge
  arc(0, 0, 52, 42, 0, 95);
  arc(0, 0, 52, 42, 130, 215);
  arc(0, 0, 52, 42, 250, 325);
  pop();
}
