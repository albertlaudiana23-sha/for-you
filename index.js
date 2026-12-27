// Draw pixel cat with heart
const canvas = document.getElementById('cat');
const ctx = canvas.getContext('2d');
canvas.width = 140;
canvas.height = 140;

const pixelSize = 10;
const cat = [
  "    1111    ",
  "   111111   ",
  "   111111   ",
  "  11111111  ",
  "  11000011  ",
  "  11000011  ",
  "  11022011  ",
  "   110011   ",
  "   111111   ",
  "    3333    ",
  "   333333   ",
  "  44333344  ",
  "  44444444  ",
  "    4444    "
];

const colors = {
  '1': '#000000',
  '0': '#ffffff',
  '2': '#fefefe',
  '3': 'rgb(179, 79, 179)',
  '4': 'rgb(179, 79, 179)'
};

cat.forEach((row, y) => {
  [...row].forEach((cell, x) => {
    if (colors[cell]) {
      ctx.fillStyle = colors[cell];
      ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
    }
  });
});

// NO button runs away 🐱
const noBtn = document.getElementById('noBtn');
function dodge() {
  const maxX = window.innerWidth - noBtn.offsetWidth - 50;
  const maxY = window.innerHeight - noBtn.offsetHeight - 50;
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  console.log('Move to:', randomX, randomY);
  noBtn.style.position = 'fixed';
  noBtn.style.left = randomX + 'px';
  noBtn.style.top = randomY + 'px';
}
noBtn.addEventListener('mouseover', dodge)
noBtn.addEventListener('click', dodge);

// YES button — hearts rain + message 💖
const yesBtn = document.getElementById('yesBtn');
const title = document.querySelector('.title');

yesBtn.addEventListener('click', () => {
  title.innerHTML = "Yeheyyyyyy! 💜<br>I love you! 🪻";
  rainHearts();
});

function rainHearts() {
  const hearts = ['💜', '🪻', '🌷',];
  setInterval(() => {
    const heart = document.createElement('span');
    heart.classList.add('heart-rain');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '-20px';
    heart.style.animationDuration = Math.random() * 2 + 2 + 's';
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 4000);
  }, 150);
}