// Screens
const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");

// Container + close
const container = document.getElementById("container");
const closeBtn = document.getElementById("closeBtn");

// First screen elements
const tapToContinue = document.getElementById("tapToContinue");
const screen1Img = document.getElementById("screen1Img");
const arrowBtn = document.getElementById("arrowBtn");

// Second screen elements
const switchBtn = document.getElementById("switchBtn");
const fanImg = document.querySelector(".fan-img");
const fanMask = document.querySelector(".fan-mask");
const sliderWrap = document.querySelector(".slider-wrap");

// ---- State ----
let isContinue = false;
let isFanOn = false;

// ===== 1. Tap to Continue =====
tapToContinue.addEventListener("click", () => {
  screen1Img.src = "images/txt1.png"; 
  tapToContinue.style.display = "none";

  arrowBtn.style.display = "flex";
  arrowBtn.style.pointerEvents = "auto";

  isContinue = true;
});

// ===== 2. SCREEN-1: Swipe Down ONLY → SCREEN-2 =====
let startY = 0;

screen1.addEventListener("touchstart", (e) => {
  startY = e.touches[0].clientY;
});

screen1.addEventListener("touchend", (e) => {
  if (!isContinue) return; // only after tap to continue

  const endY = e.changedTouches[0].clientY;
  const deltaY = endY - startY;

  if (deltaY > 30) {
    goToSecondScreen();
  }
});

// Click on arrow area → also go to second screen
arrowBtn.addEventListener("click", () => {
  if (!isContinue) return;
  goToSecondScreen();
});

function goToSecondScreen() {
  screen2.classList.add("active");
}

// ===== 3. CLOSE BUTTON =====
closeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  screen2.classList.remove("active");
  screen3.classList.remove("active");
  screen1Img.src = "images/sctxt1.png"; 
  tapToContinue.style.display = "block";
   arrowBtn.style.display = "none";
  isContinue = false;
});

// ===== 4. Toggle Switch (second screen) =====
switchBtn.addEventListener("click", () => {
  if (isFanOn) return;
  isFanOn = true;

  // move toggle
  sliderWrap.classList.add("on");

  // small delay then start fan animation + open mask
  setTimeout(() => {
    fanImg.classList.add("fan-on");
    fanMask.classList.add("mask-open");
  }, 500);

  // after 3s go to screen 3
  setTimeout(() => {
    screen2.classList.remove("active");
    screen1.classList.remove("active");
    screen3.classList.add("active");
  }, 3000);
});
