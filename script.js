// Initial scores
const scores = {
  red: 0,
  blue: 0,
  green: 0,
  yellow: 0,
};

// Helper: Update scoreboard UI
function updateScoreboard() {
  const scoreList = document.getElementById("scores");
  scoreList.innerHTML = `
    <li>Red: ${scores.red}</li>
    <li>Blue: ${scores.blue}</li>
    <li>Green: ${scores.green}</li>
    <li>Yellow: ${scores.yellow}</li>
  `;
}

// Helper: Add logs to UI
function addLog(message) {
  const logDiv = document.getElementById("logs");
  const p = document.createElement("p");
  p.textContent = message;
  logDiv.appendChild(p);
  logDiv.scrollTop = logDiv.scrollHeight; // auto scroll down
}

// ---------- Event Functions ----------

// 1. Opening Ceremony
function OpeningCeremony(scores, callback) {
  addLog("🏁 Opening Ceremony has started!");
  updateScoreboard();
  setTimeout(() => {
    callback(scores, Race100M); // pass Race100M as the next function
  }, 1000);
}

// 2. Race 100M
function Race100M(scores, callback) {
  addLog("🏃 Race 100M is starting...");

  setTimeout(() => {
    const times = {
      red: (Math.random() * 6 + 9).toFixed(2),    // 9.00 - 15.00
      blue: (Math.random() * 6 + 9).toFixed(2),
      green: (Math.random() * 6 + 9).toFixed(2),
      yellow: (Math.random() * 6 + 9).toFixed(2),
    };

    addLog(`⏱ Race times: ${JSON.stringify(times)}`);

    // Sort by time ascending
    const ranking = Object.entries(times).sort((a, b) => a[1] - b[1]);

    // Award points
    scores[ranking[0][0]] += 50; // 1st place
    scores[ranking[1][0]] += 25; // 2nd place
    scores[ranking[2][0]] += 15; // 3rd place

    addLog(`🏆 Race100M results: 1st ${ranking[0][0]}, 2nd ${ranking[1][0]}, 3rd ${ranking[2][0]}`);
    updateScoreboard();

    callback(scores, LongJump);
  }, 3000);
}

// 3. Long Jump
function LongJump(scores, callback) {
  addLog("🦘 Long Jump is starting...");

  setTimeout(() => {
    const colors = ["red", "blue", "green", "yellow"];
    const winner = colors[Math.floor(Math.random() * colors.length)];
    scores[winner] += 150;

    addLog(`🎉 Long Jump winner: ${winner} (+150 points)`);
    updateScoreboard();

    callback(scores, HighJump);
  }, 2000);
}

// 4. High Jump
function HighJump(scores, callback) {
  addLog("🏋️ High Jump event...");

  const answer = prompt("Which color jumped the highest? (red, blue, green, yellow)");

  if (answer === null || answer.trim() === "") {
    addLog("🚫 High Jump was cancelled. No points awarded.");
  } else {
    const color = answer.trim().toLowerCase();
    if (scores.hasOwnProperty(color)) {
      scores[color] += 100;
      addLog(`✅ High Jump awarded to ${color} (+100 points)`);
    } else {
      addLog("❌ Invalid color entered. No points awarded.");
    }
  }

  updateScoreboard();
  callback(scores);
}

// 5. Award Ceremony
function AwardCeremony(scores) {
  addLog("🎖 Award Ceremony begins!");
  const ranking = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  addLog(`🥇 1st Place: ${ranking[0][0]} with ${ranking[0][1]} points`);
  addLog(`🥈 2nd Place: ${ranking[1][0]} with ${ranking[1][1]} points`);
  addLog(`🥉 3rd Place: ${ranking[2][0]} with ${ranking[2][1]} points`);
  updateScoreboard();
}

// ---------- Start Button ----------
document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("logs").innerHTML = ""; // clear old logs
  OpeningCeremony(scores, Race100M);
});
