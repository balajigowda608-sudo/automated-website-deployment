const simulateButton = document.getElementById("simulate-btn");
const historyBody = document.getElementById("history-body");
const deploymentCount = document.getElementById("deployment-count");
let count = 12;

simulateButton.addEventListener("click", () => {
  count += 1;
  deploymentCount.textContent = count;
  const row = document.createElement("tr");
  const id = String(count).padStart(3, "0");
  const hash = Math.random().toString(16).slice(2, 9);
  row.innerHTML = `<td><b>#DEP-${id}</b></td><td class="mono">${hash}</td><td><span class="branch">main</span></td><td><span class="result success">● Success</span></td><td>Just now</td>`;
  historyBody.prepend(row);
  while (historyBody.children.length > 5) historyBody.lastElementChild.remove();
  simulateButton.textContent = "✓ Deployment simulated";
  window.setTimeout(() => simulateButton.textContent = "＋ Simulate deployment", 1600);
});
