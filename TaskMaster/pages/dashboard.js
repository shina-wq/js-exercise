// Data
const stats = [
  {
    title: "Active Tasks",
    value: "0",
    subtitle: "0 completed",
    icon: "check",
    iconBg: "-ib-blue",
  },
  {
    title: "Total Expenses",
    value: "$0.00",
    subtitle: "This period",
    icon: "plus",
    iconBg: "-ib-cyan",
  },
  {
    title: "Total Notes",
    value: "0",
    subtitle: "Saved notes",
    icon: "note",
    iconBg: "-ib-green",
  },
  {
    title: "Completion Rate",
    value: "0%",
    subtitle: "Task completion",
    icon: "trend",
    iconBg: "-ib-purple",
  },
];

const quickActions = [
  {
    title: "Create New Task",
    subtitle: "Add a task to your list",
    icon: "check",
    iconBg: "bg",
    iconColor: "blue",
  },
  {
    title: "Track Expense",
    subtitle: "Record a new expense",
    icon: "dollar",
    iconBg: "bg",
    iconColor: "cyan",
  },
  {
    title: "Write Note",
    subtitle: "Capture your thoughts",
    icon: "note",
    iconBg: "bg",
    iconColor: "green",
  },
];

const navItems = [
  { label: "Dashboard", icon: "dashboard", active: true },
  { label: "Tasks", icon: "logo icon", active: false },
  { label: "Community", icon: "community", active: false },
  { label: "Expenses", icon: "expenses", active: false },
  { label: "Notes", icon: "notes", active: false },
  { label: "Settings", icon: "settings", active: false },
];

// SVG helper
async function loadSvgIcon(iconName, color = "currentColor", size = 20) {
  try {
    const response = await fetch(`../assets/icons/${iconName}.svg`);
    if (!response.ok) throw new Error(`Icon ${iconName} not found`);

    const svgText = await response.text();
    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(svgText, "image/svg+xml");
    const svgElement = svgDoc.documentElement;

    // Set attributes
    svgElement.setAttribute("width", size);
    svgElement.setAttribute("height", size);
    svgElement.setAttribute("aria-hidden", "true");

    // Apply color to stroke and fill
    svgElement.style.stroke = color;
    svgElement.style.fill = color;

    // Ensure proper display
    svgElement.style.display = "block";

    return svgElement;
  } catch (error) {
    console.error("Error loading SVG:", error);
    // Fallback to simple div with icon name
    const fallback = document.createElement("div");
    fallback.textContent = iconName[0];
    fallback.style.width = `${size}px`;
    fallback.style.height = `${size}px`;
    fallback.style.display = "flex";
    fallback.style.alignItems = "center";
    fallback.style.justifyContent = "center";
    fallback.style.background = "#ccc";
    fallback.style.color = "#fff";
    fallback.style.borderRadius = "4px";
    fallback.style.fontSize = `${size * 0.6}px`;
    return fallback;
  }
}

function getCachedSvgIcon(iconName, color = "currentColor", size = 20) {
  if (!iconCache[iconName]) {
    // Return placeholder while loading
    const placeholder = document.createElement("div");
    placeholder.className = "icon-placeholder";
    placeholder.style.width = `${size}px`;
    placeholder.style.height = `${size}px`;
    placeholder.style.background = "#f3f4f6";
    placeholder.style.borderRadius = "4px";
    return placeholder;
  }

  const parser = new DOMParser();
  const svgDoc = parser.parseFromString(iconCache[iconName], "image/svg+xml");
  const svgElement = svgDoc.documentElement;

  // Clone the SVG element
  const clonedSvg = svgElement.cloneNode(true);

  // Set attributes
  clonedSvg.setAttribute("width", size);
  clonedSvg.setAttribute("height", size);
  clonedSvg.setAttribute("aria-hidden", "true");
  clonedSvg.style.stroke = color;
  clonedSvg.style.fill = color;
  clonedSvg.style.display = "block";

  return clonedSvg;
}

// nav items
function renderNav() {
  const nav = document.getElementById("Nav");
  nav.innerHTML = "";

  for (const item of navItems) {
    const btn = document.createElement("button");
    btn.className = "nav-item" + (item.active ? " active" : "");
    btn.type = "button";
    btn.dataset.label = item.label;

    const iconWrap = document.createElement("span");
    iconWrap.className = "nav-icon";
    iconWrap.style.display = "inline-flex";
    iconWrap.style.width = "20px";
    iconWrap.style.height = "20px";
    iconWrap.style.alignItems = "center";
    iconWrap.style.justifyContent = "center";
    iconWrap.style.flexShrink = "0";

    // Load SVG icon
    const iconColor = item.active ? "#2563eb" : "#6b7280";
    const iconElement = getCachedSvgIcon(item.icon, iconColor, 18);
    iconWrap.appendChild(iconElement);

    const label = document.createElement("span");
    label.className = "nav-label";
    label.textContent = item.label;

    btn.appendChild(iconWrap);
    btn.appendChild(label);

    btn.addEventListener("click", () => {
      // Update active state
      navItems.forEach((n) => (n.active = false));
      item.active = true;
      renderNav();

      if (item.label !== "Dashboard")
        showMessage(`Opening ${item.label} (demo)`);
    });

    nav.appendChild(btn);
  }
}

// Render stats
async function renderStats() {
  const grid = document.getElementById("statsGrid");
  grid.innerHTML = "";

  for (const s of stats) {
    const card = document.createElement("div");
    card.className = "-card -stat";

    const top = document.createElement("div");
    top.className = "-stat-top";

    const title = document.createElement("div");
    title.className = "-stat-title";
    title.textContent = s.title;

    const iconBg = document.createElement("div");
    iconBg.className = s.iconBg;

    // Load SVG icon for stats
    const iconElement = getCachedSvgIcon(s.icon, "#fff", 18);
    iconBg.appendChild(iconElement);

    top.appendChild(title);
    top.appendChild(iconBg);

    const valueWrap = document.createElement("div");
    valueWrap.className = "-stat-value";
    valueWrap.textContent = s.value;

    const sub = document.createElement("div");
    sub.className = "-stat-sub";
    sub.textContent = s.subtitle;

    card.appendChild(top);
    card.appendChild(valueWrap);
    card.appendChild(sub);

    grid.appendChild(card);
  }
}

// Render quick actions (updated for SVG icons)
async function renderQuickActions() {
  const container = document.getElementById("quickActions");
  container.innerHTML = "";

  const colors = ["#eff6ff", "#ecfeff", "#ecfdf5"];
  const colorMap = ["#1e40af", "#0891b2", "#059669"];

  quickActions.forEach(async (a, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "-action-btn";

    const iconWrap = document.createElement("div");
    iconWrap.className = "-action-icon";
    iconWrap.style.background = colors[idx % colors.length];

    // Load SVG icon for quick actions
    const iconElement = getCachedSvgIcon(
      a.icon,
      colorMap[idx % colorMap.length],
      16
    );
    iconWrap.appendChild(iconElement);

    const content = document.createElement("div");
    content.className = "-action-content";
    const t = document.createElement("div");
    t.className = "-action-title";
    t.textContent = a.title;
    const sub = document.createElement("div");
    sub.className = "-action-sub";
    sub.textContent = a.subtitle;
    content.appendChild(t);
    content.appendChild(sub);

    btn.appendChild(iconWrap);
    btn.appendChild(content);

    btn.addEventListener("click", () => {
      showMessage(`${a.title} clicked (demo)`);
    });

    container.appendChild(btn);
  });
}

// Toast function (corrected)
function showMessage(msg) {
  const el = document.getElementById("toast");
  if (!el) {
    alert(msg);
    return;
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toast_timeout);
  window.__toast_timeout = setTimeout(() => el.classList.remove("show"), 2500);
}

// Logout handler (corrected)
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    showMessage("Logged out (demo).");
    setTimeout(() => {
      window.location.href = "login.html"; // Fixed: login.html not login.hl
    }, 800);
  });
}

// Initialize
document.addEventListener("DOMContentLoaded", async () => {
  // Preload icons first
  await preloadIcons();

  // Then render everything
  renderNav();
  renderStats();
  renderQuickActions();
});
