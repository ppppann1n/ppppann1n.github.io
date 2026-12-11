/*
Sunset Pier - by Ann Pan
original sketch on OpenProcessing: https://openprocessing.org/sketch/3006086

changed for the website (with help from Claude, Anthropic AI):
only the first lines of setup(), so the canvas goes inside <div id="p5canvas"> on project2.html
(same way as the class 14 demo)
*/

function setup() {
  let cnv = createCanvas(400, 400);
  cnv.parent('p5canvas');
}

function draw() {


  noStroke();




  let top = color(125, 150, 145);
  let orange = color(215, 145, 95);
  let dark = color(70, 67, 62);


  let color1 = lerpColor(top, orange, 0.5);
  let color2 = lerpColor(orange, dark, 0.5);


  noStroke();

  fill(top);
  rect(0, 0, 400, 60);

  fill(color1);
  rect(0, 60, 400, 60);

  fill(orange);
  rect(0, 120, 400, 60);

  fill(color2);
  rect(0, 180, 400, 60);

  fill(dark);
  rect(0, 240, 400, 160);


  fill(top);
  rect(0, 255, 400, 145);




  fill(65, 62, 57);

  rect(0, 145, 400, 30);


  fill(72, 68, 62);

  ellipse(40, 155, 100, 25);
  ellipse(130, 158, 140, 30);
  ellipse(250, 155, 150, 28);
  ellipse(360, 157, 120, 25);






 fill(65, 98, 91);

quad(0, 165,200, 165,95, 400,0, 400);



  fill(65, 101, 105);

quad(200, 165,400, 165,400, 400,310, 400);



  blendMode(SCREEN);

  noStroke();

  fill(145, 175, 165, 35);

  ellipse(70, 205, 100, 25);
  ellipse(115, 260, 120, 20);
  ellipse(55, 320, 100, 18);

  fill(150, 180, 180, 35);

  ellipse(325, 205, 120, 20);
  ellipse(350, 265, 100, 18);
  ellipse(315, 330, 130, 20);

  blendMode(BLEND);




  push();

  translate(200, 153);
  scale(0.48);



  noStroke();

  fill(42, 52, 48);

  ellipse(0, 25, 85, 23);




  fill(175, 168, 145);

  quad(-11, 15,11, 15,8, -45,-8, -45);




  fill(75, 70, 63);

  rect(-9, -5, 18, 7);
  rect(-9, -27, 18, 7);




  fill(48, 50, 46);

  rect(-15, -50, 30, 6);




  fill(155, 165, 155);

  rect(-10, -65, 20, 15);




  fill(45, 48, 45);

  triangle(-13, -65,13, -65,0, -76);



  stroke(45, 45, 42);
  strokeWeight(2);

  line(0, -76, 0, -90);

  pop();




  push();

  translate(330, 155);
  scale(0.43);



  stroke(55, 65, 63);
  strokeWeight(4);

  line(0, 0, 0, 110);




  fill(130, 135, 125);
  stroke(50, 55, 52);
  strokeWeight(2);

  ellipse(0, 0, 12, 12);




  push();

  rotate(frameCount * 0.025);

  stroke(55, 60, 57);
  strokeWeight(3);

  line(0, 0, 0, -45);
  line(0, 0, 40, 22);
  line(0, 0, -40, 22);

  pop();

  pop();




  push();

  translate(375, 175);
  scale(0.30);

  stroke(55, 65, 63);
  strokeWeight(4);

  line(0, 0, 0, 110);

  fill(130, 135, 125);
  stroke(50, 55, 52);

  ellipse(0, 0, 12, 12);


  push();

  rotate(frameCount * 0.018);

  stroke(55, 60, 57);
  strokeWeight(3);

  line(0, 0, 0, -45);
  line(0, 0, 40, 22);
  line(0, 0, -40, 22);

  pop();

  pop();




  line(20, -10, 20, -45);
  line(20, -45, 60, -45);
  line(60, -45, 60, -15);

  pop();



  noStroke();

  fill(38, 52, 48);

  ellipse(20, 205, 25, 18);
  ellipse(38, 220, 30, 20);
  ellipse(60, 245, 35, 22);
  ellipse(82, 270, 38, 25);
  ellipse(105, 295, 40, 25);
  ellipse(130, 315, 40, 27);



  stroke(38, 55, 48);
  strokeWeight(2);

  line(20, 215, 20, 190);
  line(38, 230, 35, 200);
  line(60, 255, 55, 220);
  line(82, 280, 75, 240);
  line(105, 305, 95, 260);



 push();

translate(70, 215);
scale(0.35);

noStroke();



fill(205, 205, 190);

ellipse(0, 0, 65, 30);




fill(185, 190, 180);

ellipse(-8, -5, 35, 18);




fill(205, 205, 190);

ellipse(23, -18, 14, 35);
ellipse(27, -35, 13, 28);




ellipse(29, -48, 18, 18);




fill(145, 100, 70);

triangle(37, -49,50, -45,37, -42);




fill(40);

ellipse(32, -51, 3, 3);




fill(90, 120, 110, 80);

ellipse(0, 15, 70, 7);

pop();






	push();

translate(100, 255);
scale(0.45);

noStroke();




fill(205, 205, 190);

ellipse(0, 0, 65, 30);




fill(185, 190, 180);

ellipse(-8, -5, 35, 18);



fill(205, 205, 190);

ellipse(23, -18, 14, 35);
ellipse(27, -35, 13, 28);



ellipse(29, -48, 18, 18);




fill(145, 100, 70);

triangle(37, -49,50, -45,37, -42);




fill(40);

ellipse(32, -51, 3, 3);




fill(90, 120, 110, 80);

ellipse(0, 15, 70, 7);

pop();




 fill(92, 86, 76);

quad(193, 168,207, 168,310, 400,90, 400);


noStroke();

fill(55, 53, 47, 150);



quad(190, 170,195, 170,102, 400,90, 400);


quad(205, 170,210, 170,310, 400,298, 400)



  line(193, 170, 105, 400);
  line(207, 170, 295, 400);




  stroke(60, 57, 50);
  strokeWeight(2);

  line(188, 190, 212, 190);
  line(180, 220, 220, 220);
  line(168, 255, 232, 255);
  line(150, 295, 250, 295);
  line(125, 345, 275, 345);
  line(105, 390, 295, 390);





//bike

  push();

  translate(200, 315);
  scale(0.78);




  noFill();

  stroke(32, 35, 33);
  strokeWeight(3);

  ellipse(-25, 25, 38, 38);
  ellipse(28, 25, 38, 38);



  strokeWeight(1.5);

  ellipse(-25, 25, 5, 5);
  ellipse(28, 25, 5, 5);




  stroke(30, 33, 31);
  strokeWeight(2);

  line(-25, 25, 0, 5);
  line(0, 5, 28, 25);
  line(-25, 25, 28, 25);
  line(0, 5, 8, 25);




  line(28, 25, 35, 8);
  line(35, 8, 42, 8);




  line(-4, 5, -12, 5);

  line(-16, 3, -8, 3);




  stroke(30, 33, 31);
  strokeWeight(5);

  line(0, -25, 8, 5);




  line(0, -20, 28, 0);
  line(28, 0, 35, 8);




  line(8, 5, -5, 25);
  line(8, 5, 20, 25);




  noStroke();

  fill(35, 38, 36);

  ellipse(0, -40, 18, 18);




  fill(75, 86, 82);

  ellipse(3, -18, 27, 30);

  pop();


//
  noStroke();

  fill(28, 35, 33);

  ellipse(15, 380, 90, 90);
  ellipse(60, 370, 105, 100);
  ellipse(110, 385, 105, 85);
  ellipse(160, 375, 110, 95);

  ellipse(230, 390, 100, 80);
  ellipse(285, 375, 110, 100);
  ellipse(340, 385, 110, 90);
  ellipse(395, 370, 100, 110);



//cat
  push();

  translate(330, 335);
  scale(0.50);

  noStroke();

  fill(35, 40, 38);




  ellipse(0, 10, 35, 28);




  ellipse(-5, -12, 32, 28);




  triangle(-20, -20,-14, -40,-5, -20);

  triangle(-10, -20,12, -40,10, -18);




  fill(180, 165, 105);

  ellipse(-12, -12, 5, 5);
  ellipse(3, -12, 5, 5);





  pop();




stroke(55, 58, 54);
strokeWeight(2);
noFill();


line(60, 110, 66, 106);
line(66, 106, 72, 110);


line(82, 103, 88, 99);
line(88, 99, 94, 103);


line(300, 100, 306, 96);
line(306, 96, 312, 100);


line(325, 110, 331, 106);
line(331, 106, 337, 110);


  stroke(170, 185, 175, 80);
  strokeWeight(1);

  line(15, 200, 50, 200);
  line(85, 225, 130, 225);
  line(20, 280, 65, 280);
  line(95, 320, 110, 320);

  stroke(175, 190, 190, 75);

  line(270, 195, 315, 195);
  line(335, 225, 385, 225);
  line(255, 275, 300, 275);
  line(315, 315, 370, 315);


	//

fill(55, 58, 54);
noStroke();

// buildings
push()
	translate(30,164)
rect(0, -18, 45, 18);
rect(45, -25, 50, 25);
rect(45+50, -15, 30, 15);




rect(-20, 0,160, 5);




}
