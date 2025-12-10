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
const textImg = document.getElementById("textImg");
const fanImg = document.querySelector(".fan-img");
const fanMask = document.querySelector(".fan-mask");
const sliderWrap = document.querySelector(".slider-wrap");

// ---- State ----
let isContinue = false;
let isFanOn = false;

// make sure screen1 can receive pointer events
if (screen1) screen1.style.pointerEvents = "auto";

// ===== 1. Tap to Continue =====
tapToContinue.addEventListener("click", () => {
  if (screen1Img) screen1Img.src = "images/txt1.png";
  tapToContinue.style.display = "none";
  arrowBtn.style.display = "flex";
  arrowBtn.style.pointerEvents = "auto";
  isContinue = true;
});

// ===== 2. Drag top -> bottom detection for screen1 =====
// We'll trigger goToSecondScreen once per gesture when user drags down past threshold.

const DRAG_THRESHOLD = 50; // pixels
let startY = null;
let handled = false; // ensures single trigger per gesture

// TOUCH events (mobile)
screen1.addEventListener(
  "touchstart",
  (e) => {
    if (!isContinue) return;
    if (!e.touches || !e.touches[0]) return;
    startY = e.touches[0].clientY;
    handled = false;
  },
  { passive: true }
);

screen1.addEventListener(
  "touchmove",
  (e) => {
    if (!isContinue || handled || startY === null) return;

    const currentY = e.touches[0].clientY;
    const diff = currentY - startY;

    if (diff > DRAG_THRESHOLD) {
      handled = true;
      goToSecondScreen();
    }
  },
  { passive: true }
);

screen1.addEventListener(
  "touchend",
  () => {
    startY = null;
    handled = false;
  },
  { passive: true }
);

// MOUSE events (desktop)
let mouseDown = false;
let mouseStartY = null;

screen1.addEventListener("mousedown", (e) => {
  if (!isContinue) return;
  mouseDown = true;
  mouseStartY = e.clientY;
  handled = false;
});

screen1.addEventListener("mousemove", (e) => {
  if (!isContinue || !mouseDown || handled || mouseStartY === null) return;
  const diff = e.clientY - mouseStartY;
  if (diff > DRAG_THRESHOLD) {
    handled = true;
    goToSecondScreen();
    setTimeout(() => {
      textImg.style.display = "block";
      switchBtn.style.display = "block";
    }, 500);
  }
});

window.addEventListener("mouseup", () => {
  mouseDown = false;
  mouseStartY = null;
  handled = false;
});

function goToSecondScreen() {
  // ensure visible: add active (your CSS shows screen2 when .active)
  if (screen2) screen2.classList.add("active");
  // if you want to scroll container down 100vh instead, uncomment:
  // container.scrollTo({ top: window.innerHeight, behavior: "smooth" });
}

// ===== 3. CLOSE BUTTON (reset) =====
closeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (screen2) screen2.classList.remove("active");
  if (screen3) screen3.classList.remove("active");
  if (screen1Img) screen1Img.src = "images/sctxt1.png";
  tapToContinue.style.display = "block";
  arrowBtn.style.display = "none";
  isContinue = false;
  isFanOn = false;

  // reset fan visuals
  if (fanImg) fanImg.classList.remove("fan-on");
  if (fanMask) fanMask.classList.remove("mask-open");
  if (sliderWrap) sliderWrap.classList.remove("on");
});

// ===== 4. Toggle Switch (second screen) =====
switchBtn.addEventListener("click", () => {
  if (isFanOn) return;
  isFanOn = true;

  // move toggle
  if (sliderWrap) sliderWrap.classList.add("on");

  // small delay then start fan animation + open mask
  setTimeout(() => {
    if (fanImg) fanImg.classList.add("fan-on");
    if (fanMask) fanMask.classList.add("mask-open");
  }, 500);

  // after 3s show screen3 inside same layout
  setTimeout(() => {
    if (screen2) screen2.classList.remove("active");
    if (screen1) screen1.classList.remove("active");
    if (screen3) screen3.classList.add("active");
  }, 3000);
});
