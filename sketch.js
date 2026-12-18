let bgCol;
let pCol;
let sCol;

let jbFont;

let pages = [];

let p0;

//Purp: 151, 37, 233
//Blue: 88, 133, 229

function preload() {
  jbFont = loadFont("assets/JetBrainsMonoNerdFont-Medium.ttf");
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
  constructor(title, content, length = width) {
    this.title = title;
    this.content = content;
    this.length = length - 20;
  }

  disp() {
    textSize(48);
    noStroke();
    text(this.title, 10, 48);
    stroke(sCol);
    line(10, 68, width - 10, 60);
    noStroke();
    textSize(24);
    //text(this.content, 10, 98);
    let lines = this.wrapText();
    for (let i = 0; i < lines.length; i++) {
      text(lines[i], 10, 98 + (i * 30));
    }
  }

  wrapText() {
    let words = this.content.split(" ");
    let lines = [];
    let currentLine = "";

    for (let i = 0; i < words.length; i++) {
      let testLine = currentLine + words[i] + " ";
      let testWidth = textWidth(testLine);

      if (testWidth > this.length && i > 0) {
        lines.push(currentLine);
        currentLine = words[i] + " ";
      } else {
        currentLine = testLine;
      }
    }
    lines.push(currentLine);
    return lines;
  }
}