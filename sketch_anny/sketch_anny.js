// ------------------------------------------------------
//   2000 SENTENCE CLICK–GENERATIVE CANVAS (p5.js)
//   Sentences appear at click, shrink on click,
//   disappear after 10 shrinks, multilingual
// ------------------------------------------------------

let sentences = [];
let active = [];
let TOTAL_SENTENCES = 2000;

let baseSentences = [
  "I feel like jumping for joy!",
  "见到你很高兴.",
  "I've never been so excited in my life.",
  "I can't wait for tomorrow.",
  "まさにこれこそ私が求めていたものです!",
  "I'm filled with happiness right now.",
  "Je me sens tellement chanceuse aujourd'hui.",
  "Je suis vraiment contrariée par cette situation.",
  "Ojalá las cosas fueran diferentes.",
  "It makes me feel so low.",
  "わあ、信じられない！",
  "我喜欢你.",
  "Don't worry, everything will be okay.",
  "You're not alone in this.",
  "I'm so sorry you're going through this.",
  "I'll support you no matter what.",
  "我会一直陪伴你.",
  "당신은 이것을 극복할 수 있을 거라고 믿어요.",
  "Take your time, I'm here.",
];

// multilingual procedural vocabulary
let subjects = [
  "I", "You", "We", "They", "People", "Everyone",
  "今天我", "你们", "我们", "有人", "Hola", "Je", 
  "私は", "あなたは", "私たちは", 
  "Yo", "Tú", "Nosotros", "Ellos"
];

let verbs = [
  "feel", "am", "seem", "become", "stay", "remain",
  "感到", "觉得", "aime", "sentiment", "感じる", "思う",
  "siento", "parezco", "estoy"
];

let emotions = [
  "happy today", "excited", "calm", "curious", "surprised",
  "full of energy", "motivated", "hopeful", "confident",
  "ready for something new",
  "开心", "平静", "惊讶", "放松", "期待一点什么",
  "triste", "heureux", 
  "嬉しい", "わくわくしている",
  "feliz", "emocionado"
];

let endings = [
  ".", " right now.", " today.", " at the moment.", " for now.",
  " 今天。", " 啊。", " 呢。", 
  "aujourd'hui", " noir",
  "。", 
  ".", 
  "!"
];

function setup() {
  createCanvas(1980, 1080);

  textFont("Akzidenz-Grotesk");
  textSize(36);

  generateSentences();
}

// ------------------------------------------------------
// Generate 2000 sentences (your sentences + auto ones)
// ------------------------------------------------------
function generateSentences() {
  // First insert your original sentences
  for (let s of baseSentences) {
    sentences.push(new SentenceObj(s));
  }

  // Fill the rest procedurally
  while (sentences.length < TOTAL_SENTENCES) {
    let s = subjects[int(random(subjects.length))] + " " +
            verbs[int(random(verbs.length))] + " " +
            emotions[int(random(emotions.length))] +
            endings[int(random(endings.length))];

    sentences.push(new SentenceObj(s));
  }
}

function draw() {
  background(255);

  for (let s of active) {
    s.display();
  }
}

// ------------------------------------------------------
// Click behavior:
// 1. If clicking a sentence → shrink it
// 2. Else → appear new sentence at click position
// ------------------------------------------------------
function mousePressed() {

  // shrink clicked ones
  for (let s of active) {
    if (s.isMouseInside(mouseX, mouseY)) {
      s.shrink();
      return;
    }
  }

  // create new sentence
  if (sentences.length > 0) {
    let next = sentences.shift();
    next.x = mouseX;
    next.y = mouseY;
    active.push(next);
  }
}

// ------------------------------------------------------
// Sentence Class
// ------------------------------------------------------
class SentenceObj {

  constructor(t) {
    this.text = t;
    this.x = random(50, width - 50);
    this.y = random(50, height - 50);
    this.size = 38;
    this.shrinkCount = 0;
  }

  display() {
    if (this.shrinkCount >= 10) return; // fully gone
    textSize(this.size);
    fill(0);
    text(this.text, this.x, this.y);
  }

  isMouseInside(mx, my) {
    let w = textWidth(this.text);
    let h = this.size;
    return mx > this.x &&
           mx < this.x + w &&
           my < this.y &&
           my > this.y - h;
  }

  shrink() {
    this.shrinkCount++;
    this.size = max(0, 38 - this.shrinkCount);  
  }
}
