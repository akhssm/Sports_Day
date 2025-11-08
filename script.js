// 🎨 Define team colors and initialize scores
const colors = ['red', 'blue', 'green', 'yellow'];
let scores = { red: 0, blue: 0, green: 0, yellow: 0 };

// 🎯 Get DOM elements
const logArea = document.getElementById('logArea');
const scoreboardEl = document.getElementById('scoreboard');

// 📝 Utility: Append logs to both console and on-page log area
function appendLog(...parts) {
  const txt = parts.join(' ');
  console.log(txt);
  logArea.textContent =
    logArea.textContent === 'Logs will appear here...' ? txt : logArea.textContent + '\n' + txt;
  logArea.scrollTop = logArea.scrollHeight;
}

// 🏁 Render the live scoreboard in UI
function renderScores() {
  scoreboardEl.innerHTML = '';
  colors.forEach((c) => {
    const card = document.createElement('div');
    card.className = 'card';
    const pill = document.createElement('div');
    pill.className = 'color-pill';
    pill.style.background = c;
    card.appendChild(pill);
    const name = document.createElement('div');
    name.textContent = c.toUpperCase();
    name.style.fontWeight = '700';
    const pts = document.createElement('div');
    pts.textContent = scores[c] + ' pts';
    pts.className = 'muted';
    card.appendChild(name);
    card.appendChild(pts);
    scoreboardEl.appendChild(card);
  });
}

// 🔁 Reset all scores
function resetScores() {
  scores = { red: 0, blue: 0, green: 0, yellow: 0 };
  renderScores();
  appendLog('Scores have been reset.');
}

// 🏆 Opening Ceremony — starts the event chain
function OpeningCeremony(cb) {
  appendLog('Opening Ceremony: Let the games begin!');
  appendLog('Initial scores:', JSON.stringify(scores));

  setTimeout(() => {
    appendLog('Opening Ceremony finished — moving to Race100M.');
    if (typeof cb === 'function') cb(scores, LongJump);
  }, 1000);
}

// 🏃‍♂️ Race100M — generate random times and update scores
function Race100M(scoresObj, next) {
  appendLog('\n--- Race100M started ---');
  appendLog('Previous scores:', JSON.stringify(scoresObj));

  // Generate random race times (1–10 seconds)
  const times = {};
  colors.forEach((c) => (times[c] = +(1 + Math.random() * 9).toFixed(2)));
  appendLog('Race times (s):', JSON.stringify(times));

  // Determine top two winners
  const sorted = Object.entries(times).sort((a, b) => a[1] - b[1]);
  const first = sorted[0][0];
  const second = sorted[1][0];

  appendLog(`1st: ${first.toUpperCase()} (+50), 2nd: ${second.toUpperCase()} (+25)`);
  scoresObj[first] += 50;
  scoresObj[second] += 25;

  appendLog('Updated scores after Race100M:', JSON.stringify(scoresObj));
  renderScores();

  setTimeout(() => {
    appendLog('Race100M finished — moving to LongJump.');
    if (typeof next === 'function') next(scoresObj, HighJump);
  }, 1500);
}

// 🏃‍♀️ LongJump — randomly pick a color and award points
function LongJump(scoresObj, next) {
  appendLog('\n--- LongJump started ---');
  appendLog('Previous scores:', JSON.stringify(scoresObj));

  const winner = colors[Math.floor(Math.random() * colors.length)];
  appendLog(`LongJump winner: ${winner.toUpperCase()} (+150)`);
  scoresObj[winner] += 150;

  appendLog('Updated scores after LongJump:', JSON.stringify(scoresObj));
  renderScores();

  setTimeout(() => {
    appendLog('LongJump finished — moving to HighJump.');
    if (typeof next === 'function') next(scoresObj, AwardCeremony);
  }, 1200);
}

// 🦘 HighJump — take user input for winner color
function HighJump(scoresObj, next) {
  appendLog('\n--- HighJump started ---');
  appendLog('Previous scores:', JSON.stringify(scoresObj));

  const answer = prompt('HighJump: Enter the color (red, blue, green or yellow) that had the highest jump:');
  if (answer === null) {
    appendLog('HighJump was cancelled by the user. No points awarded.');
  } else {
    const normalized = String(answer).trim().toLowerCase();
    if (colors.includes(normalized)) {
      appendLog(`User answered: ${normalized.toUpperCase()} — awarding +100 points.`);
      scoresObj[normalized] += 100;
      appendLog('Updated scores after HighJump:', JSON.stringify(scoresObj));
      renderScores();
    } else {
      appendLog(`Invalid input (${answer}). No points awarded.`);
    }
  }

  setTimeout(() => {
    appendLog('HighJump finished — moving to AwardCeremony.');
    if (typeof next === 'function') next(scoresObj);
  }, 800);
}

// 🏅 AwardCeremony — display final results and trigger confetti
function AwardCeremony(scoresObj) {
  appendLog('\n=== Award Ceremony ===');
  appendLog('Final scores:', JSON.stringify(scoresObj));

  const ranking = Object.entries(scoresObj).sort((a, b) => b[1] - a[1]);
  ranking.forEach((entry, idx) => {
    const [color, pts] = entry;
    appendLog(`${idx + 1}. ${color.toUpperCase()} — ${pts} pts`);
  });

  const winner = ranking[0][0];
  appendLog(`\n🏆 Winner: ${winner.toUpperCase()} with ${ranking[0][1]} points!`);
  renderScores();

  // 🎉 Trigger confetti animation for 5 seconds
  launchConfetti();
  setTimeout(stopConfetti, 5000);
}

/* -----------------------------------------------------
   🎊 CONFETTI ANIMATION (Pure JS, no libraries)
----------------------------------------------------- */
let confettiInterval;

function launchConfetti() {
  const colors = ['#7c3aed', '#10b981', '#3b82f6', '#f59e0b', '#ef4444'];
  const confettiContainer = document.createElement('div');
  confettiContainer.style.position = 'fixed';
  confettiContainer.style.top = '0';
  confettiContainer.style.left = '0';
  confettiContainer.style.width = '100%';
  confettiContainer.style.height = '100%';
  confettiContainer.style.pointerEvents = 'none';
  confettiContainer.id = 'confettiContainer';
  document.body.appendChild(confettiContainer);

  confettiInterval = setInterval(() => {
    const confetti = document.createElement('div');
    confetti.style.position = 'absolute';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.opacity = Math.random();
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
    confetti.style.transition = 'top 2s linear, left 2s ease-out';
    confettiContainer.appendChild(confetti);

    // Animate falling confetti
    requestAnimationFrame(() => {
      confetti.style.top = window.innerHeight + 'px';
      confetti.style.left = parseFloat(confetti.style.left) + (Math.random() * 200 - 100) + 'px';
    });

    // Remove confetti after animation
    setTimeout(() => confetti.remove(), 2500);
  }, 50);
}

// 🧹 Stop confetti animation
function stopConfetti() {
  clearInterval(confettiInterval);
  const container = document.getElementById('confettiContainer');
  if (container) container.remove();
}

/* -----------------------------------------------------
   🎮 BUTTON HANDLERS
----------------------------------------------------- */
document.getElementById('startBtn').addEventListener('click', () => {
  appendLog('\n>>> Starting sports day (callback chain)');
  renderScores();
  OpeningCeremony((scoresParam, nextEvent) => {
    Race100M(scoresParam, nextEvent);
  });
});

document.getElementById('resetBtn').addEventListener('click', resetScores);

// 🧭 Initial scoreboard render
renderScores();
