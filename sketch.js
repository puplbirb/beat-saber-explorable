let bgCol;
let pCol;
let sCol;

let p0 = new Page("Hello", "This is a test page");

//Purp: 151, 37, 233
//Blue: 88, 133, 229

function setup() {
  createCanvas(windowWidth, windowHeight);

  bgCol = color(0, 0, 32);
  pCol = color(151, 37, 233);
  sCol = color(88, 133, 229);
}

function draw() {
  background(bgCol);
  fill(pCol);
  p0.disp();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

class Page {
  constructor(title, content) {
    this.title = title;
    this.content = content;
  }

  disp() {
    text(this.title, 10, 30);
    text(this.content, 10, 60);
  }
}