let bgCol;
let pCol;
let sCol;

let jbFont;

let pages = [];

let p0;

//Purp: 151, 37, 233
//Blue: 88, 133, 229

function preload() {
  jbFont = loadFont("JetBrainsMonoNerdFont-Medium.ttf");
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  bgCol = color(0, 0, 32);
  pCol = color(151, 37, 233);
  sCol = color(88, 133, 229);

  textFont(jbFont);

  p0 = new Page("An Introduction", "Beat Saber is a VR rhythm game where you cut bloqs (usually to the beat of the playing song). It was released in 2019");
  pages.push(p0);
}

function draw() {
  background(bgCol);
  fill(pCol);
  pages[0].disp();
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
    textSize(48);
    noStroke();
    text(this.title, 10, 48);
    stroke(sCol);
    line(10, 68, width - 10, 60);
    noStroke();
    textSize(24);
    text(this.content, 10, 98);
  }
}