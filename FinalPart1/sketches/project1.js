/*
Angel Bunny - by Ann Pan
original sketch on OpenProcessing: https://openprocessing.org/sketch/3047005

changed for the website (with help from Claude, Anthropic AI):
only the first lines of setup(), so the canvas goes inside <div id="p5canvas"> on project1.html
(same way as the class 14 demo)
*/

let faceH = 150;

function drawPlaid() {
	push();
	noStroke();

	background(250, 238, 244);

	fill(200, 190, 240, 90);

	for (let x = 0; x < width; x += 40) {
		rect(x, 0, 20, height);
	}

	for (let y = 0; y < height; y += 40) {
		rect(0, y, width, 20);
	}

	pop();
}

function setup() {
	let cnv = createCanvas(400, 400);
	cnv.parent('p5canvas');
	angleMode(DEGREES);

}

function draw() {
	let angle = (mouseX - width / 2) / 30;

	drawPlaid();

	/// ears ///
	// left
	push();
	translate(width / 3.4, 160);
	rotate(angle);
	drawEars(0, 160 / 2);
	pop();

	// right
	push();
	translate(width - width / 3.4, 160);
	rotate(angle);
	drawEars(0, 160 / 2);
	pop();

	/// face ///
	push()
	noStroke()
	fill(193, 241, 239)
	ellipse(width / 2, height / 2, 200, faceH);
	pop()

	//////////////////////////blush
	if (faceH == 130) {
		drawBlush(270, 230);
	}

	/// halo ///
	push();
	noFill();

	stroke(255, 255, 255, 200);
	strokeWeight(10);
	ellipse(width / 2, 120, 95, 45);
	pop();

	/// eyes ///

	if (faceH == 130) {
		drawCloseEyes(228, 200)
	} else {
		// left
		drawEyes(155, 205);
		push();
		translate(150, 195);
		rotate(160);
		drawEyebrowns(0, 0);
		pop();

		// right
		drawEyes(245, 205);
		push();
		translate(250, 195);
		scale(-1, 1);
		rotate(160);
		drawEyebrowns(0, 0);
		pop();
	}

	/// mouth ///
	if (faceH == 130) {
		drawOpenMouth(width / 2, 225);
	} else {
		drawMouth(width / 2, 229);
	}

}
///////////////Q1////////////Is it possible to put all of these changes directly inside mousePressed()?
function mousePressed() {
	if (faceH == 150) {
		faceH = 130;
	} else {
		faceH = 150;
	}
}
/////////mousePress openMouth
function drawOpenMouth(x, y) {
	push();
	stroke(99, 99, 99);
	strokeWeight(6);
	fill(230, 158, 195);
	triangle(x - 15, y, x + 15, y, x, y + 20);
	pop();
}

/////////functionSet
function drawEars(x, y) {
	noStroke()
	push()
	fill(193, 241, 239)
	ellipse(x, y, 50, 155);
	pop()
	push()
	fill(174, 191, 234)
	ellipse(x, y - 10, 30, 100);
	pop()
}

function drawEyes(x, y) {
	let dx = (mouseX - width / 2) / 100;
	let dy = (mouseY - height / 2) / 50;

	push();
	stroke(99, 99, 99);
	fill(99, 99, 99);

	strokeWeight(10);

	ellipse(x, y, 35, 50);
	pop();

	/// highlight ///
	push();
	noStroke()
	fill(255, 255, 255);
	ellipse(x + dx, y + dy - 10, 40, 20);
	ellipse(x + dx, y + dy + 8, 20, 5);
	pop();
}

function drawEyebrowns(x, y) {
	noFill();
	stroke(99, 99, 99);
	strokeWeight(10);
	arc(x, y, 60, 30, 10, 180);
}

function drawCloseEyes(x, y) {
	push();
	noFill();
	stroke(99, 99, 99);
	strokeWeight(8);
	line(x, y, x + 40, y + 20);
	pop();
	push();
	noFill();
	stroke(99, 99, 99);
	strokeWeight(8);
	line(width - (x + 40), y + 20, width - x, y);
	pop();

}

function drawBlush(x, y) {
	noStroke()
	fill(255, 171, 214)
	ellipse(x, y, 60, 30)
	ellipse(width - x, y, 60, 30)
}

function drawMouth(x, y) {
	push();
	stroke(99, 99, 99);
	strokeWeight(8);
	translate(x, y);
	line(0, 0, 10, 15);
	scale(-1, 1);
	line(0, 0, 10, 15);
	pop();
}
