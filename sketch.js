let particles = [];
let bigMode = false;

function setup() {
  createCanvas(500, 400);

  
  for (let i = 0; i < 120; i++) {
    particles.push(new Particle(random(width), random(height)));
  }
}

function draw() {

  background(0, 0, 0);
  fill(255);
textSize(18);
text("Hover and click mouse over squares", 10, height - 10);


  for (let p of particles) {
    p.update();
    p.display();
  }
}

function mousePressed() {
  
  bigMode = !bigMode;


  for (let p of particles) {
    p.col = color(
      random(150, 255),
      random(150, 255),
      random(150, 255)
    );
  }
}

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;

    this.size = random(8, 15);

   
    this.col = color(
      random(150, 255),
      random(150, 255),
      random(150, 255)
    );

  
    this.xSpeed = random(-0.5, 0.5);
    this.ySpeed = random(-0.5, 0.5);
  }

  update() {
    this.x += this.xSpeed;
    this.y += this.ySpeed;

  
    if (this.x > width) this.x = 0;
    if (this.x < 0) this.x = width;
    if (this.y > height) this.y = 0;
    if (this.y < 0) this.y = height;
  }

  display() {
    
    let d = dist(this.x, this.y, mouseX, mouseY);

  
    let currentSize = this.size;
    if (bigMode) {
      currentSize = this.size + 12;
    }

   
    if (d < 60) {
      stroke(255);
      strokeWeight(2);
      fill(this.col);
      rect(this.x, this.y, currentSize + 6, currentSize + 6);
    } else {
      noStroke();
      fill(this.col);
      rect(this.x, this.y, currentSize, currentSize);
    }
  }
}
