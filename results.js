import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { db } from "./firebase-init.js";

let chartInstance;

async function loadResults() {
  try {
    const snapshot = await getDocs(collection(db, "votes"));
    const voteCounts = {};

    snapshot.forEach((doc) => {
      const data = doc.data();
      const name = data.name?.trim();
      if (name) {
        voteCounts[name] = (voteCounts[name] || 0) + 1;
      }
    });

    displayChart(voteCounts);
  } catch (error) {
    console.error("Error loading results:", error);
    document.getElementById("leaderboard").innerText = "Failed to load results.";
  }
}

function displayChart(counts) {
  const names = Object.keys(counts);
  const votes = Object.values(counts);
  const total = votes.reduce((a, b) => a + b, 0);

  const colors = names.map((_, i) => `hsl(${i * 45}, 70%, 60%)`);
  const ctx = document.getElementById("voteChart").getContext("2d");

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: names,
      datasets: [{
        label: "Votes",
        data: votes,
        backgroundColor: colors,
        borderColor: "#fff",
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      animation: false,
      plugins: {
        legend: { position: "bottom" },
        title: { display: true, text: "Vote Distribution" }
      }
    }
  });

  // Display leaderboard
  const leaderboardDiv = document.getElementById("leaderboard");
  const sorted = names.map((name, i) => ({
    name,
    votes: votes[i],
    percent: ((votes[i] / total) * 100).toFixed(1)
  })).sort((a, b) => b.votes - a.votes);

  leaderboardDiv.innerHTML = `
    <h2>Ranking</h2>
    <ul>
      ${sorted.map((p, i) => `<li>${i + 1}. ${p.name} — ${p.votes} votes (${p.percent}%)</li>`).join("")}
    </ul>
  `;
}

// Refresh every second
setInterval(loadResults, 1000);

// Initial load
loadResults();