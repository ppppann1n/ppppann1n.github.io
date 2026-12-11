/*
Bunny with a Giant Knife - by Ann Pan
original sketch on OpenProcessing: https://openprocessing.org/sketch/3030898
License: Creative Commons Attribution NonCommercial ShareAlike (https://creativecommons.org/licenses/by-nc-sa/3.0)

changed for the website (with help from Claude, Anthropic AI):
only the first lines of setup(), so the canvas goes inside <div id="p5canvas"> on project7.html
(same way as the class 14 demo)
*/

function setup() {
  let cnv = createCanvas(850, 750);
  cnv.parent('p5canvas');
}

function draw() {
  background(235, 240, 245);

  //knifesize
  let knifeSize = map(mouseY, 0, height, 3.5, 0.5);
  knifeSize = constrain(knifeSize, 0.5, 3.5);

  // body size
  let charSize = map(knifeSize, 0.5, 3.5, 1.0, 0.45);

  // body position
  push();
  translate(300, 690);
  scale(charSize);
  translate(-300, -690);


  drawLeg(265, 470);
  drawLeg(335, 470);
  drawEars(300, 180, color(255));
  drawBody(300, 385, color(255, 170, 200), knifeSize / charSize);
  drawHead(300, 180, color(255));
  pop();
}

// ---------------- HEAD----------------

function drawHead(x, y, fur) {
  stroke(220, 30, 100);
  strokeWeight(3);

  drawMohawk(x, y - 90);

  // face
  fill(fur);
  ellipse(x, y, 200, 190);

  // eyes
  drawEye(x - 40, y - 5, 1);
  drawEye(x + 40, y - 5, -1);

  // nose
  fill(255, 120, 160);
  triangle(x - 8, y + 25, x + 8, y + 25, x, y + 35);

  // mouth
  noFill();
  arc(x - 8, y + 38, 16, 14, 0, PI);
  arc(x + 8, y + 38, 16, 14, 0, PI);

  // teeth
  fill(255);
  rect(x - 7, y + 40, 7, 12);
  rect(x, y + 40, 7, 12);
}

function drawMohawk(x, y) {
  fill(220, 30, 100);
  let heights = [40, 60, 85, 60, 40];
  for (let i = 0; i < 5; i++) {
    let left = x - 30 + i * 12;
    triangle(left, y + 10, left + 12, y + 10, left + 6, y - heights[i]);
  }
}


function drawEars(x, y, fur) {
  stroke(220, 30, 100);
  strokeWeight(3);


  drawEar(x - 100, y + 165, fur);
  drawEar(x + 100, y + 165, fur);

  // earrings
  drawEarring(x - 126, y + 30, 14);
  drawEarring(x - 127, y + 60, 10);
  drawEarring(x + 127, y + 45, 18);
}

function drawEar(x, y, fur) {
  fill(fur);
  ellipse(x, y, 55, 410);
  fill(255, 200, 210);
  ellipse(x, y + 10, 25, 330);
}

function drawEarring(x, y, size) {
  noFill();
  circle(x, y, size);
}

function drawEye(x, y, dir) {
  fill(220, 30, 100);
  ellipse(x, y+5, 24, 54);

strokeWeight(8);
  line(x - 20 * dir, y - 28, x + 20 * dir, y - 16);
	strokeWeight(3);
}

// ---------------- BODY ----------------

function drawBody(x, y, furColor, knifeSize) {
  stroke(70, 50, 50);
  strokeWeight(3);
  fill(furColor);


  drawArm(x - 80, y - 45, radians(25));
  drawArm(x + 80, y - 45, radians(-25));
	function drawArm(x, y, angle) {
  push();
  translate(x, y);
  rotate(angle);
  ellipse(0, 0, 30, 140);
  pop();
}

  // belly
  ellipse(x, y-50, 150, 180);

  drawSpiral(x, y -35);

  //knife
  drawKnife(x + 85, y + 40, knifeSize);


  stroke(70, 50, 50);
  strokeWeight(3);
  fill(furColor);
  circle(x + 85, y + 40, 25);
}

function drawSpiral(x, y) {
  noFill();
  beginShape();
  for (let a = 0; a < 4 * PI; a += 0.2) {
    let r = a * 3;
    vertex(x + cos(a) * r, y + sin(a) * r);
  }
  endShape();
}

function drawKnife(x, y, s) {
  push();
  translate(x, y);
  rotate(-0.6);
  scale(s);

  // hooked metal end of the handle
  stroke(80);
  strokeWeight(2);
  fill(150);
  beginShape();
  vertex(-30, -12);
  vertex(-48, -16);
  vertex(-56, -4);
  vertex(-50, 10);
  vertex(-44, 10);
  vertex(-46, 0);
  vertex(-30, 8);
  endShape(CLOSE);

  // wooden handle
  fill(110, 70, 40);
  rect(-30, -10, 60, 20, 5);

  // metal guard
  fill(150);
  rect(30, -16, 10, 32, 3);

  // blade
  beginShape();
  vertex(40, -12); // top edge
  vertex(180, -14);
  vertex(330, -6);
  vertex(450, 4);
  vertex(510, 20); // tip
  vertex(430, 30); // bottom edge
  vertex(330, 40);
  vertex(230, 28);
  vertex(150, 14);
  vertex(40, 10);
  endShape(CLOSE);

  noFill();
  stroke(130);
  beginShape();
  vertex(50, -2);
  vertex(180, -2);
  vertex(310, 10);
  endShape();

  // 40m
  noStroke();
  fill(70, 50, 50);
  textSize(24);
  textAlign(CENTER, CENTER);
  text("40m", 260, 14);

  pop();
}

// ---------------- LEGS----------------

function drawLeg(x, y) {
  // pants
  stroke(30, 60, 120);
  strokeWeight(2);
  fill(50, 100, 190);
  rect(x - 25, y-90, 50, 160);


  drawSandal(x, y + 180);
}

function drawSandal(x, y) {
  stroke(90, 60, 40);
  strokeWeight(2);

  // sole
  fill(150, 110, 70);
  ellipse(x, y - 100, 80, 34);

  // straps
  fill(245);
  rect(x - 32, y - 128, 64, 12, 5);
  rect(x - 32, y - 112, 64, 12, 5);

  // buckles
  fill(190);
  circle(x + 24, y - 122, 6);
  circle(x + 24, y -106, 6);
}
