const API_BASE = "http://localhost:8000/api/v1";

// ---------- Tab switching ----------
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
  });
});

// ---------- Search ----------
document.getElementById("search-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = document.getElementById("search-query").value.trim();
  const resultsEl = document.getElementById("search-results");

  if (!query) return;

  resultsEl.innerHTML = `<p class="loading">Searching…</p>`;

  try {
    const res = await fetch(`${API_BASE}/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, top_k: 5 }),
    });

    if (!res.ok) throw new Error(`API error ${res.status}`);
    const data = await res.json();

    if (!data.results.length) {
      resultsEl.innerHTML = `<p class="warning">No results found for this query.</p>`;
      return;
    }

    resultsEl.innerHTML = data.results
      .map(
        (r) => `
      <div class="result-card">
        <div class="meta">${r.product} · ${r.topic_type} · ${r.source}</div>
        <div class="excerpt">${escapeHtml(r.excerpt)}</div>
        <div class="score">Relevance: ${(r.score * 100).toFixed(0)}%</div>
      </div>`
      )
      .join("");
  } catch (err) {
    resultsEl.innerHTML = `<p class="error">Could not connect to the API. Is the backend running?<br><small>${err.message}</small></p>`;
  }
});

// ---------- Generate ----------
document.getElementById("generate-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const sourceText = document.getElementById("source-text").value.trim();
  const outputType = document.getElementById("output-type").value;
  const product = document.getElementById("product").value.trim();
  const outputEl = document.getElementById("generate-output");

  if (!sourceText) return;

  outputEl.innerHTML = `<p class="loading">Generating…</p>`;

  try {
    const res = await fetch(`${API_BASE}/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source_text: sourceText, output_type: outputType, product }),
    });

    if (!res.ok) throw new Error(`API error ${res.status}`);
    const data = await res.json();

    const warnings = data.warnings.length
      ? `<p class="warning">${data.warnings.join(" ")}</p>`
      : "";

    outputEl.innerHTML = `
      <div class="output-box">
        ${warnings}
        <pre>${escapeHtml(data.content)}</pre>
        <button class="copy-btn" data-content="${escapeAttr(data.content)}">Copy to clipboard</button>
      </div>`;

    outputEl.querySelector(".copy-btn").addEventListener("click", (ev) => {
      navigator.clipboard.writeText(ev.target.dataset.content);
      ev.target.textContent = "Copied!";
      setTimeout(() => (ev.target.textContent = "Copy to clipboard"), 2000);
    });
  } catch (err) {
    outputEl.innerHTML = `<p class="error">Could not connect to the API. Is the backend running?<br><small>${err.message}</small></p>`;
  }
});

// ---------- Utilities ----------
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return str.replace(/"/g, "&quot;").replace(/\n/g, "&#10;");
}
