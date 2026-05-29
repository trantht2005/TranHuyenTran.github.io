/* ==========================================================================
   TRAN HUYEN TRAN'S RESEARCH SCRAPBOOK - INTERACTION ENGINE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initCursor();
  initDragAndDrop();
  initSpeechBubbles();
  initFolderCabinet();
  initStickerDropper();
});

/* ==========================================================================
   1. Custom Sketchy Cursor
   ========================================================================== */
function initCursor() {
  const cursor = document.getElementById("custom-cursor");
  if (!cursor) return;

  document.addEventListener("mousemove", (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });

  document.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
  });

  document.addEventListener("mouseenter", () => {
    cursor.style.opacity = "1";
  });

  // Scale up cursor on clickable items
  const clickables = document.querySelectorAll("a, button, [role='button'], .manila-folder, .draggable-item, #profile-pic");
  clickables.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      cursor.style.transform = "translate(-2px, -2px) scale(1.4)";
    });
    item.addEventListener("mouseleave", () => {
      cursor.style.transform = "translate(-2px, -2px) scale(1)";
    });
  });
}

/* ==========================================================================
   2. Manila Folder Cabinet (Research Experience)
   ========================================================================== */
function initFolderCabinet() {
  // Select first folder by default
  selectFolder(1);
}

function selectFolder(index) {
  const folders = document.querySelectorAll(".manila-folder");
  folders.forEach((folder, idx) => {
    if (idx + 1 === index) {
      folder.classList.add("active");
    } else {
      folder.classList.remove("active");
    }
  });
}

// Bind to window to allow HTML onClick handler
window.selectFolder = selectFolder;

/* ==========================================================================
   3. Touch/Mouse Drag and Drop (Bulletin Board)
   ========================================================================== */
function initDragAndDrop() {
  const draggables = document.querySelectorAll(".draggable-item");
  const corkboard = document.querySelector(".bulletin-cork");
  
  if (!corkboard) return;

  draggables.forEach((item) => {
    let isDragging = false;
    let startX, startY;
    let initialLeft, initialTop;

    // Standard Mouse events
    item.addEventListener("mousedown", dragStart);
    
    // Touchscreen events
    item.addEventListener("touchstart", dragStart, { passive: false });

    function dragStart(e) {
      // Don't drag if clicking links inside sticky notes
      if (e.target.tagName === "A" || e.target.tagName === "BUTTON") return;
      
      e.preventDefault();
      isDragging = true;
      
      // Lift item visually
      item.style.zIndex = "1000";
      
      const clientX = e.type.startsWith("touch") ? e.touches[0].clientX : e.clientX;
      const clientY = e.type.startsWith("touch") ? e.touches[0].clientY : e.clientY;

      startX = clientX;
      startY = clientY;

      initialLeft = item.offsetLeft;
      initialTop = item.offsetTop;

      document.addEventListener("mousemove", dragMove);
      document.addEventListener("mouseup", dragEnd);
      
      document.addEventListener("touchmove", dragMove, { passive: false });
      document.addEventListener("touchend", dragEnd);
    }

    function dragMove(e) {
      if (!isDragging) return;
      e.preventDefault();

      const clientX = e.type.startsWith("touch") ? e.touches[0].clientX : e.clientX;
      const clientY = e.type.startsWith("touch") ? e.touches[0].clientY : e.clientY;

      const dx = clientX - startX;
      const dy = clientY - startY;

      let newLeft = initialLeft + dx;
      let newTop = initialTop + dy;

      // Restrict boundaries to corkboard dimensions
      const boardWidth = corkboard.clientWidth;
      const boardHeight = corkboard.clientHeight;
      const itemWidth = item.offsetWidth;
      const itemHeight = item.offsetHeight;

      // Keep it within the corkboard box
      if (newLeft < 10) newLeft = 10;
      if (newLeft > boardWidth - itemWidth - 10) newLeft = boardWidth - itemWidth - 10;
      if (newTop < 10) newTop = 10;
      if (newTop > boardHeight - itemHeight - 10) newTop = boardHeight - itemHeight - 10;

      item.style.left = `${newLeft}px`;
      item.style.top = `${newTop}px`;
    }

    function dragEnd() {
      if (!isDragging) return;
      isDragging = false;

      // Drop down element, restore relative stacking
      item.style.zIndex = "5";

      document.removeEventListener("mousemove", dragMove);
      document.removeEventListener("mouseup", dragEnd);
      document.removeEventListener("touchmove", dragMove);
      document.removeEventListener("touchend", dragEnd);
    }
  });
}

/* ==========================================================================
   4. Academic & Economics Speech Bubble Quotes
   ========================================================================== */
const RESEARCH_JOKES = [
  "Hello there! I'm Tran. Welcome to my interactive economics scrapbook desk! Drag the stickers, flip the research files, or click around to leave ink splats!",
  "My high school literature prize taught me how to write beautifully. My FTU economics degree taught me to back it up with robust standard errors! 📊✍️",
  "I love econometric models. They're like relationships: you try hard to fit, you manage errors, and you pray for statistical significance! 😂",
  "Why did the researcher cross the road? To verify if the treatment effect was statistically significant from zero! 🛣️🧪",
  "In the long run, we are all dead... but my panel dataset is due this Thursday! Let's get STATA running! 📈💻",
  "Did you know loss aversion bias explains why losing $10 hurts twice as much as finding $10 feels good? Behavioral economics is beautiful! 🧠💰",
  "My paper shows that public debt is an inverted U-curve. Too much debt breaks growth, but national innovation acts as the perfect cushion! 🛡️🚀",
  "Female education is the absolute best human development multiplier! Empirics prove it, societies thrive on it. 🎓✊",
  "STATA is my paint, panel datasets are my canvas, and academic integrity is my compass. Let's do some economics! 🎨🔍"
];

function initSpeechBubbles() {
  const profilePic = document.getElementById("profile-pic");
  const speechBubble = document.getElementById("speech-bubble");
  const speechText = speechBubble ? speechBubble.querySelector(".speech-text") : null;
  
  if (!profilePic || !speechText) return;

  let currentJokeIndex = 0;

  profilePic.addEventListener("click", () => {
    // Pick next quote
    currentJokeIndex = (currentJokeIndex + 1) % RESEARCH_JOKES.length;
    
    // Add satisfying click wiggle to photo
    profilePic.style.transform = "scale(0.92) rotate(-5deg)";
    setTimeout(() => {
      profilePic.style.transform = "";
    }, 150);

    // Fade bubble out and back in with new text
    speechBubble.style.transform = "scale(0.8) rotate(4deg)";
    speechBubble.style.opacity = "0.2";
    
    setTimeout(() => {
      speechText.textContent = RESEARCH_JOKES[currentJokeIndex];
      speechBubble.style.transform = "scale(1.0) rotate(4deg)";
      speechBubble.style.opacity = "1";
    }, 200);
  });
}

/* ==========================================================================
   5. Interactive Background Sticker Dropper
   ========================================================================== */
const STICKER_DOODLES = [
  "⭐", "🌟", "✏️", "☕", "💡", "❓", "📎", "✔", "📈", "🎓", "✊", "🎨", "📝", "🍂"
];

function initStickerDropper() {
  const desk = document.querySelector(".scrapbook-desk");
  const doodleContainer = document.getElementById("canvas-doodles");

  if (!desk || !doodleContainer) return;

  desk.addEventListener("click", (e) => {
    // Only drop sticker if user clicked directly on the desk background canvas
    // and NOT on any nested card, link, or input
    const isDesk = e.target === desk || e.target === doodleContainer;
    if (!isDesk) return;

    // Grab coordinates relative to document
    const rect = doodleContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Spawn a random sticker character
    const randomSticker = STICKER_DOODLES[Math.floor(Math.random() * STICKER_DOODLES.length)];

    const span = document.createElement("span");
    span.className = "dropped-doodle";
    span.textContent = randomSticker;
    
    // Position absolute on canvas
    span.style.left = `${clickX}px`;
    span.style.top = `${clickY}px`;
    
    // Randomize rotation
    const rotation = Math.random() * 60 - 30; // -30deg to 30deg
    span.style.setProperty("--rot", `${rotation}deg`);

    doodleContainer.appendChild(span);

    // Limit maximum dropped doodles to keep memory clean
    if (doodleContainer.children.length > 50) {
      doodleContainer.removeChild(doodleContainer.firstChild);
    }
  });
}
