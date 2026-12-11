/*
My Camera Roll - by Ann Pan
original sketch on OpenProcessing: https://openprocessing.org/sketch/3042715

changed for the website (with help from Claude, Anthropic AI):
only the first lines of setup(), so the canvas goes inside <div id="p5canvas"> on project6.html
(same way as the class 14 demo)
*/

let ballPos = 50;
let type= ["food","outfit","selfie","people","animal","scenery","object","chat","meme","shopping","info","art","inspiration","other"];
let foodc = [241, 80, 37]
let outfitc=[199, 28, 99]
let selfiec=[197, 222, 222]
let peoplec =[230, 232, 230]
let animalc=[45, 6, 6]
let sceneryc = [153, 222, 197]
let objectc= [206, 208, 206]
let chatc = [226, 239, 239]
let memec =[28, 156, 199]
let shoppingc = [34, 6, 46]
let infoc = [255, 255, 255]
let artc= [199, 180, 28]
let inspirationc = [25, 25, 25]
let otherc = [240, 228, 235]
let textColor = [foodc,outfitc, selfiec, peoplec, animalc, sceneryc, objectc, chatc,memec,shoppingc, infoc, artc, inspirationc,otherc];

function setup() {
	let cnv = createCanvas(800,600);
	cnv.parent('p5canvas');
	background(255);

//unpost/////////////////////
	// unpost food = 10
	noStroke();
  fill(foodc);
  for (let i = 0; i < 10; i++) {
    circle(random(150,780),random(20,580), 20);
  }


// unpost outfit = 10
noStroke();
  fill(outfitc);
  for (let i = 0; i < 10; i++) {
    circle(random(150,780),random(20,580), 20);
  }

// unpost selfie = 6
noStroke();
  fill(selfiec);
  for (let i = 0; i < 6; i++) {
    circle(random(150,780),random(20,580), 20);
  }

//unpost people=24
	noStroke();
  fill(peoplec);
  for (let i = 0; i < 24; i++) {
    circle(random(150,780),random(20,580), 20);
  }

	//unpost animal=1

	noStroke();
  fill(animalc);
  for (let i = 0; i < 1; i++) {
    circle(random(150,780),random(20,580), 20);
  }
	//unpost scenery=5

	noStroke();
  fill(sceneryc);
  for (let i = 0; i < 5; i++) {
    circle(random(150,780),random(20,580), 20);
  }

	//unpost object= 7
	noStroke();
  fill(objectc);
  for (let i = 0; i < 7; i++) {
    circle(random(150,780),random(20,580), 20);
  }

	//unpost chat=3

	noStroke();
  fill(chatc);
  for (let i = 0; i < 3; i++) {
    circle(random(150,780),random(20,580), 20);
  }

	//unpost meme=0
	//unpost shopping=5
	noStroke();
  fill(shoppingc);
  for (let i = 0; i < 5; i++) {
    circle(random(150,780),random(20,580), 20);
  }

	//unpost info=2

	noStroke();
  fill(infoc);
  for (let i = 0; i < 2; i++) {
    circle(random(150,780),random(20,580), 20);
  }

	//unpost art=10
	noStroke();
  fill(artc);
  for (let i = 0; i < 10; i++) {
    circle(random(150,780),random(20,580), 20);
  }

	//unpost inspiration=4
	noStroke();
  fill(inspirationc);
  for (let i = 0; i < 4; i++) {
    circle(random(150,780),random(20,580), 20);
  }

	//unpost other=2
		noStroke();
  fill(otherc);
  for (let i = 0; i < 2; i++) {
    circle(random(150,780),random(20,580), 20);
  }
}



//left side information sheet
function draw(){


	for(let i= 0;i<14; i++){
	push()
noStroke()
fill(textColor[i])
circle(ballPos,ballPos+i*40,20)
		pop()
		fill(200)
	text(type[i],ballPos+25,ballPos+i*40)

}
	/////bigball
fill(255)
circle(450,300,300)

	///////////////post//////////

  for (let fi = 0; fi < 10; fi++) {
    unpostCircle();
  }

function unpostCircle(c) {
  noStroke()
	fill(c);
  let x = random(300, 650);
  let y = random(150, 450);
	//(x - a)² + (y - b)² = r²
  while ((x - 450) * (x - 450) + (y - 300) * (y - 300) > 140 * 140) {
    x = random(300, 650);
    y = random(150, 450);
  }
  circle(x, y, 8);
}

// post food = 0
// post outfit = 57
for (let fi = 0; fi < 57; fi++) {
  unpostCircle(outfitc);
}

// post selfie = 25
for (let fi = 0; fi < 25; fi++) {
  unpostCircle(selfiec);
}

//post people=5
	for (let fi = 0; fi < 5; fi++) {
  unpostCircle(peoplec);
}

	//post animal=0
	//post scenery=1
	for (let fi = 0; fi < 1; fi++) {
  unpostCircle(sceneryc);}

	//post object= 0
	//post chat=0
	//post meme=1
	for (let fi = 0; fi < 1; fi++) {
  unpostCircle(memec);
		}
	//post shopping=0
	//post info=0
	//post art=0
	//post inspiration=0
	//post other=0
}
