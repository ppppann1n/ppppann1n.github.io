/*
Optical Illusion (bubble tea afterimage) - by Ann Pan
original sketch on OpenProcessing: https://openprocessing.org/sketch/3036317

changed for the website (with help from Claude, Anthropic AI):
only the first lines of setup(), so the canvas goes inside <div id="p5canvas"> on project3.html
(same way as the class 14 demo)
*/

//afterimage mint boba illusion
//stare at the dot for 20 sec (inverted colors)
//then it turns gray, but you see mint green!

////timerReference/https://editor.p5js.org/marynotari/sketches/S1T2ZTMp-
let timer = 0

function setup() {
	let cnv = createCanvas(600, 600);
	cnv.parent('p5canvas');
	noStroke()
}

function draw() {
	background(230)

	//restart button with hover (if statement)
	let xPos = 20
	let yPos = 20
	let size = 80

	let minX = xPos
	let maxX = xPos + size
	let minY = yPos
	let maxY = yPos + size

	if (minX < mouseX &&
		mouseX < maxX &&
		minY < mouseY &&
		mouseY < maxY) {
		timer = 0
		fill(180, 166, 171)
	} else {
		fill(255)
	}
	rect(xPos, yPos, size)

	fill(0)
	textSize(12)
	text('restart', xPos + 20, yPos + 45)


	let pearlColor = 0
	textSize(24)
	if (timer < 1200) {
		//drink in inverted color
		fill(181, 23, 158)
		rect(200, 250, 200, 250)
		pearlColor = 205

		//countdown
		fill(0)
		text('stare at the dot', 210, 555)
		text(int(20 - timer / 60), 290, 585)
	} else {
		//drink turns gray
		fill(200)
		rect(200, 250, 200, 250)
		//pearls turn dark
		pearlColor = 50

		fill(0)
		text('what color do you see?', 175, 555)
	}

	//pearls
	randomSeed(3)
	fill(pearlColor)
	//bottom row
	for (let i = 0; i < 5; i++) {
		circle(220 + i * 40 + random(-3, 3), 478 + random(-4, 4), 32)
	}
	//middle row
	for (let i = 0; i < 4; i++) {
		circle(240 + i * 40 + random(-3, 3), 444 + random(-4, 4), 32)
	}


	//clear cup, line drawing only
	noFill()
	stroke(0)
	strokeWeight(3)

	//cup
	rect(200, 150, 200, 350)

	//straw
	rect(320, 80, 20, 300)

	//dot to stare at
	noStroke()
	fill(0)
	circle(300, 360, 8)

	timer += 1
}
