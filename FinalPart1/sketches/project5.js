/*
Here, Kitty Kitty - by Ann Pan
original sketch on OpenProcessing: https://openprocessing.org/sketch/3062366

Image credits:
TODO: write where each picture comes from (cat.gif, start_cat.gif, hand.gif,
accept.gif, attack.gif, escape.gif, start_hands.png)

changed for the website (with help from Claude, Anthropic AI):
1. setup(): the canvas goes inside <div id="p5canvas"> on project5.html (same way as the class 14 demo)
2. the pictures are now in the folder images/project5/, so every loadImage() has that folder in front
*/

// A stray cat walks on the street. Someone tries to pet it kindly,
// but from the cat's point of view, a giant hand is a threat.


// GLOBALS

let level = 0;

// scene 1: people walking toward the cat
let walk = 0;
let side = 2;
let peopleCount = 0;
let stopTimer = 0;
// scene 2: the chase
let handX = 60;
let handY = 60;
let secondTimer = 0;
let dotsLeft = 10;
// buttons
let startButton;
let restartButton;

// images
let catImg;
let startCatImg;
let handImg;
let acceptImg;
let attackImg;
let escapeImg;
let startHandsImg;

// colors
let catColor = [228, 225, 222];
let stripeColor = [170, 160, 155];
let earColor = [240, 200, 200];
let skinColor = [240, 205, 175];
let pantsColors = [
	[70, 80, 105],
	[130, 100, 80],
	[55, 55, 60],
	[40, 40, 50]
];
let shoeColors = [
	[35, 35, 35],
	[225, 225, 225],
	[110, 65, 40],
	[25, 25, 25]
];

// SETUP

async function setup() {
	let cnv = createCanvas(600, 400);
	cnv.parent('p5canvas');
	angleMode(DEGREES);
	catImg = await loadImage('images/project5/cat.gif');
	startCatImg = await loadImage('images/project5/start_cat.gif');
	handImg = await loadImage('images/project5/hand.gif');
	acceptImg = await loadImage('images/project5/accept.gif');
	attackImg = await loadImage('images/project5/attack.gif');
	escapeImg = await loadImage('images/project5/escape.gif');
	startHandsImg = await loadImage('images/project5/start_hands.png');
	startButton = new Button(width / 2, 320, "Start", 200, 56);
	restartButton = new Button(width / 2, 330, "Play again", 160, 50);
}

//DRAW

function draw() {
	if (level == 0) {
		drawStart();
	} else if (level == 1) {
		drawScene1();
	} else if (level == 2) {
		drawScene2();
	} else if (level == 3) {
		drawEndingEscape();
	} else if (level == 4) {
		drawEndingAccept();
	} else if (level == 5) {
		drawEndingAttack();
	}
}

// EVENTS

function mousePressed() {
	if (level == 0) {
		startButton.checkClicked();
		if (startButton.clicked == true) {
			startScene1();
		}
	} else if (level == 2) {

		if (handX - 90 < mouseX &&
			mouseX < handX + 90 &&
			handY - 90 < mouseY &&
			mouseY < handY + 90) {
			level = 5;
		}
	} else if (level >= 3) {
		restartButton.checkClicked();
		if (restartButton.clicked == true) {
			level = 0;
		}
	}
}

////////////////START SCREEN /////////////////////
function drawStart() {
	background(255);

	image(startCatImg, width / 2 - 75, 75, 150, 150);

	noStroke();
	textAlign(CENTER, CENTER);
	fill(0);
	textSize(25);
	text("Here, Kitty Kitty", width / 2, 45);
	textSize(15);
	text("Move the mouse to control the cat.  Click to scratch.", width / 2, 250);

	image(startHandsImg, startButton.x - 100, startButton.y - 28, 200, 56);

	fill(120, 70, 60);
	textSize(16);
	text("Start", startButton.x, startButton.y - 5);
}

///////////////////SCENE 1: WALKING ON THE STREET

function startScene1() {
	walk = 0;
	side = 2;
	peopleCount = 0;
	stopTimer = 0;
	level = 1;
}

function drawScene1() {
	// wall and sidewalk
	background(205, 210, 220);
	noStroke();
	fill(175, 175, 180);
	rect(0, 220, width, 180);

	// lines
	stroke(155);
	strokeWeight(2);
	for (let i = -6; i <= 6; i++) {
		line(width / 2 + i * 15, 220, width / 2 + i * 120, height);
	}
	line(0, 220, width, 220);

	// the person walking toward the cat
	drawPerson(walk, side, peopleCount);

	if (peopleCount < 2) {

		walk += 1;
		if (walk > 130) {
			walk = 0;
			peopleCount += 1;
			if (peopleCount == 2) {
				side = 0;
			} else {
				side = random(-2, 2);
			}
		}
	} else {
		// lastPerson
		if (walk < 90) {
			walk += 0.6;
		} else {
			stopTimer += 1;
			if (stopTimer > 120) {
				startScene2();
			}
		}
	}

	// darker animation
	noStroke();
	fill(0, stopTimer);
	rect(0, 0, width, height);

	drawCatHead(mouseX);

	fill(255);
	noStroke();
	textAlign(CENTER, TOP);
	textSize(16);
	if (peopleCount == 0) {
		text("Just another day on the street...", width / 2, 20);
	}
	if (stopTimer > 30) {
		text("Someone stopped in front of you.", width / 2, 20);
	}
}

/////person
function drawPerson(w, s, n) {
	let footY = 220 + w * 1.5;
	let legW = 4 + w * 0.4;
	let legLen = 20 + w * 4;
	let personX = width / 2 + s * w;

	noStroke();

	// shadow
	fill(0, 40);
	ellipse(personX, footY + legW * 0.3, legW * 5, legW * 0.8);

	// legs
	fill(pantsColors[n]);
	rect(personX - legW * 1.5, footY - legLen, legW, legLen);
	rect(personX + legW * 0.5, footY - legLen, legW, legLen);

	// shoes
	fill(shoeColors[n]);
	ellipse(personX - legW, footY, legW * 2, legW * 0.8);
	ellipse(personX + legW, footY, legW * 2, legW * 0.8);
}
/////cat backhead
function drawCatHead(x) {
	push();
	translate(x, 0);
	noStroke();

	// ears
	fill(catColor);
	triangle(-85, 390, -70, 295, -10, 345);
	triangle(85, 390, 70, 295, 10, 345);

	// head
	fill(catColor);
	ellipse(0, 440, 210, 200);

	// stripes
	noFill();
	stroke(stripeColor);
	strokeWeight(8);
	arc(0, 375, 30, 26, 200, 340);
	arc(0, 392, 70, 40, 205, 335);
	arc(0, 412, 120, 56, 210, 330);

	pop();
}
//////////////////////SCENE 2: THE CHASE

function startScene2() {
	handX = 60;
	handY = 60;
	secondTimer = 0;
	dotsLeft = 10;
	level = 2;
}

function drawScene2() {
	// timer
	secondTimer += 1;
	if (secondTimer == 60) {
		dotsLeft -= 1;
		secondTimer = 0;
	}

	// ground
	background(175, 175, 180);
	stroke(160);
	strokeWeight(2);
	for (let x = 0; x < width; x += 80) {
		line(x, 0, x, height);
	}
	for (let y = 0; y < height; y += 80) {
		line(0, y, width, y);
	}

	//hand
	if (handX < mouseX) {
		handX += 1.8;
	} else {
		handX -= 1.8;
	}
	if (handY < mouseY) {
		handY += 1.8;
	} else {
		handY -= 1.8;
	}

	// cat
	image(catImg, mouseX - 45, mouseY - 50, 90, 100);

	// hand
	drawHandImage(handX, handY);

	// countdown
	noStroke();
	fill(235, 160, 90);
	for (let i = 0; i < dotsLeft; i++) {
		circle(30 + i * 20, 26, 12);
	}
	fill(40);
	textAlign(LEFT, TOP);
	textSize(14);
	text("Run! Click to scratch when the hand is close.", 20, 40);

	// B: the hand touches the cat

	if (handX - 50 < mouseX &&
		mouseX < handX + 50 &&
		handY - 50 < mouseY &&
		mouseY < handY + 50) {
		level = 4;
	}

	// A: survived 10 seconds
	if (dotsLeft == 0) {
		level = 3;
	}
}


//  hand in scene 2

function drawHandImage(x, y) {
	push();
	translate(x, y);
	if (mouseX < x) {
		scale(-1, 1);
	}
	image(handImg, -70, -60, 140, 120);
	pop();
}

//ENDINGS

// A: escape
function drawEndingEscape() {
	background(205, 210, 220);
	noStroke();
	fill(175, 175, 180);
	rect(0, 220, width, 180);



	image(escapeImg, width / 2 - 150, 30, 300, 225);

	drawEndingText("ESCAPE", "You ran away. The street is yours again.");
}

// B: accept
function drawEndingAccept() {
	background(250, 225, 220);


	image(acceptImg, width / 2 - 95, 62, 190, 190);

	// hearts
	fill(230, 110, 130);
	noStroke();
	drawHeart(170, 120, 1);
	drawHeart(430, 160, 0.8);

	drawEndingText("ACCEPT", "Maybe the hand was kind after all.");
}

// C: attack
function drawEndingAttack() {
	background(60, 40, 45);

	image(attackImg, width / 2 - 130, 0, 260, 260);

	drawEndingText("ATTACK", "You scratched the hand and ran.");
}

function drawEndingText(title, message) {
	noStroke();
	fill(255);
	textAlign(CENTER, CENTER);
	textSize(36);
	text(title, width / 2, 40);
	fill(40);
	rect(0, 262, width, 36);
	fill(255);
	textSize(16);
	text(message, width / 2, 280);

	restartButton.drawButton();
}

function drawHeart(x, y, s) {
	push();
	translate(x, y);
	scale(s);
	circle(-8, 0, 18);
	circle(8, 0, 18);
	triangle(-17, 3, 17, 3, 0, 22);
	pop();
}

//CLASS

class Button {
	constructor(xPosition, yPosition, txt, w, h) {
		this.x = xPosition;
		this.y = yPosition;
		this.txt = txt;
		this.w = w;
		this.h = h;
		this.clicked = false;
	}

	drawButton() {
		push();
		rectMode(CENTER);
		noStroke();
		fill(235, 160, 90);
		rect(this.x, this.y, this.w, this.h, 25);
		fill(255);
		textAlign(CENTER, CENTER);
		textSize(18);
		text(this.txt, this.x, this.y);
		pop();
	}

	checkClicked() {
		let minX = this.x - this.w / 2;
		let minY = this.y - this.h / 2;
		let maxX = this.x + this.w / 2;
		let maxY = this.y + this.h / 2;
		if (minX < mouseX &&
			mouseX < maxX &&
			minY < mouseY &&
			mouseY < maxY &&
			mouseIsPressed) {
			this.clicked = true;
		} else {
			this.clicked = false;
		}
	}
}
