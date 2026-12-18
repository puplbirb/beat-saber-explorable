let bgCol;
let pCol;
let sCol;

function setup() {
  createCanvas(windowWidth, windowHeight);

  bgCol = color(0, 0, 32);
  pCol = color(100, 220, 100);
  sCol = color(100, 100, 220);
}

function draw() {
  background(bgCol);
  fill(pCol);
  circle(width / 2, height / 2, 100);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
