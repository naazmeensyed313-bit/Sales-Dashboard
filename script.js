const ranges = {
  month: {
    revenue: "$824.6K",
    pipeline: "$2.18M",
    winrate: "34.7%",
    deal: "$38.2K",
    goal: 78,
    trend: [42, 58, 52, 74, 69, 92, 86, 111, 105, 132, 128, 151],
  },
  quarter: {
    revenue: "$2.43M",
    pipeline: "$6.82M",
    winrate: "36.1%",
    deal: "$41.5K",
    goal: 84,
    trend: [118, 142, 136, 164, 178, 191, 203, 227, 219, 251, 265, 288],
  },
  year: {
    revenue: "$9.86M",
    pipeline: "$18.4M",
    winrate: "32.9%",
    deal: "$35.8K",
    goal: 72,
    trend: [540, 625, 590, 710, 775, 830, 805, 930, 1010, 1105, 1180, 1260],
  },
};

const stages = [
  { name: "Discovery", value: "$438K", progress: 64, color: "#2563eb" },
  { name: "Proposal", value: "$682K", progress: 78, color: "#0f9f8f" },
  { name: "Negotiation", value: "$514K", progress: 58, color: "#d97706" },
  { name: "Contract", value: "$289K", progress: 42, color: "#4f46e5" },
];

const regions = [
  { name: "North America", value: "$412K", progress: 88, color: "#16a34a" },
  { name: "EMEA", value: "$267K", progress: 62, color: "#2563eb" },
  { name: "APAC", value: "$146K", progress: 44, color: "#d97706" },
];

const deals = [
  { account: "Northstar Cloud", owner: "Maya Chen", stage: "Contract", value: "$82,400", close: "May 14", tone: "positive" },
  { account: "Brightline Retail", owner: "Owen Patel", stage: "Proposal", value: "$61,900", close: "May 17", tone: "neutral" },
  { account: "Atlas Health", owner: "Noah Reed", stage: "Discovery", value: "$39,200", close: "May 21", tone: "neutral" },
  { account: "Harbor Finance", owner: "Iris Kim", stage: "Negotiation", value: "$104,700", close: "May 28", tone: "negative" },
  { account: "Vector Labs", owner: "Lena Ortiz", stage: "Contract", value: "$73,100", close: "Jun 03", tone: "positive" },
];

const revenueCanvas = document.getElementById("revenue-chart");
const goalCanvas = document.getElementById("goal-chart");
const revenueContext = revenueCanvas.getContext("2d");
const goalContext = goalCanvas.getContext("2d");

function setCanvasScale(canvas, context) {
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(1, Math.floor(rect.width * ratio));
  canvas.height = Math.max(1, Math.floor(rect.height * ratio));
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  return rect;
}

function drawRevenueChart(values) {
  const rect = setCanvasScale(revenueCanvas, revenueContext);
  const ctx = revenueContext;
  const width = rect.width;
  const height = rect.height;
  const padding = { top: 18, right: 18, bottom: 34, left: 44 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const max = Math.max(...values) * 1.15;
  const min = 0;

  ctx.clearRect(0, 0, width, height);
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#dce4ee";
  ctx.fillStyle = "#657084";
  ctx.font = "12px Inter, sans-serif";

  for (let i = 0; i <= 4; i += 1) {
    const y = padding.top + (chartHeight / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();

    const label = Math.round((max - ((max - min) / 4) * i) / 10) * 10;
    ctx.fillText(`$${label}K`, 4, y + 4);
  }

  const points = values.map((value, index) => ({
    x: padding.left + (chartWidth / (values.length - 1)) * index,
    y: padding.top + chartHeight - ((value - min) / (max - min)) * chartHeight,
  }));

  const area = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
  area.addColorStop(0, "rgba(37, 99, 235, 0.24)");
  area.addColorStop(1, "rgba(37, 99, 235, 0)");

  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.lineTo(points[points.length - 1].x, height - padding.bottom);
  ctx.lineTo(points[0].x, height - padding.bottom);
  ctx.closePath();
  ctx.fillStyle = area;
  ctx.fill();

  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();

  points.forEach((point) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ["W1", "W2", "W3", "W4", "W5", "W6"].forEach((label, index) => {
    const x = padding.left + (chartWidth / 5) * index;
    ctx.fillStyle = "#657084";
    ctx.fillText(label, x - 8, height - 10);
  });
}

function drawGoalChart(percent) {
  const rect = setCanvasScale(goalCanvas, goalContext);
  const ctx = goalContext;
  const width = rect.width;
  const height = rect.height;
  const center = Math.min(width, height) / 2;
  const radius = center - 12;
  const lineWidth = 18;
  const start = -Math.PI / 2;
  const end = start + Math.PI * 2 * (percent / 100);

  ctx.clearRect(0, 0, width, height);
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.arc(width / 2, height / 2, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "#eef3f8";
  ctx.stroke();

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#0f9f8f");
  gradient.addColorStop(1, "#2563eb");

  ctx.beginPath();
  ctx.arc(width / 2, height / 2, radius, start, end);
  ctx.strokeStyle = gradient;
  ctx.stroke();
}

function renderProgressList(targetId, items, trackClass) {
  const target = document.getElementById(targetId);
  target.innerHTML = items.map((item) => `
    <div class="stage-row">
      <div class="row-top">
        <span>${item.name}</span>
        <strong>${item.value}</strong>
      </div>
      <div class="${trackClass}" aria-label="${item.name} progress">
        <span style="width: ${item.progress}%; background: ${item.color}"></span>
      </div>
    </div>
  `).join("");
}

function renderDeals() {
  const table = document.getElementById("deals-table");
  table.innerHTML = deals.map((deal) => `
    <tr>
      <td>${deal.account}</td>
      <td>${deal.owner}</td>
      <td><span class="status ${deal.tone}">${deal.stage}</span></td>
      <td>${deal.value}</td>
      <td>${deal.close}</td>
    </tr>
  `).join("");
}

function updateDashboard(range) {
  const data = ranges[range];
  document.getElementById("revenue-value").textContent = data.revenue;
  document.getElementById("pipeline-value").textContent = data.pipeline;
  document.getElementById("winrate-value").textContent = data.winrate;
  document.getElementById("deal-value").textContent = data.deal;
  document.getElementById("goal-percent").textContent = `${data.goal}%`;
  drawRevenueChart(data.trend);
  drawGoalChart(data.goal);
}

document.querySelectorAll("[data-range]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-range]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    updateDashboard(button.dataset.range);
  });
});

document.querySelectorAll("select").forEach((select) => {
  select.addEventListener("change", () => {
    const activeRange = document.querySelector("[data-range].active").dataset.range;
    updateDashboard(activeRange);
  });
});

window.addEventListener("resize", () => {
  const activeRange = document.querySelector("[data-range].active").dataset.range;
  updateDashboard(activeRange);
});

renderProgressList("stage-list", stages, "stage-track");
renderProgressList("region-list", regions, "region-track");
renderDeals();
updateDashboard("month");
