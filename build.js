#!/usr/bin/env node
/**
 * PromptPulse Daily — Static SEO Blog & Utility Site Generator
 * Generates all HTML pages, JSON-LD structured data, sitemap.xml, robots.txt, and RSS feed.xml into /docs for GitHub Pages.
 */
const fs = require("fs");
const path = require("path");

const SITE_URL = "https://hasi4.github.io";
const SITE_NAME = "PromptPulse Daily";
const SITE_TAGLINE = "Practical AI Guides, Tech Fixes & Free Online Tools";
const DOCS_DIR = path.join(__dirname, "docs");
const POSTS_DIR = path.join(DOCS_DIR, "posts");

fs.mkdirSync(POSTS_DIR, { recursive: true });
fs.writeFileSync(path.join(DOCS_DIR, ".nojekyll"), "");
fs.copyFileSync(path.join(__dirname, "ads-config.js"), path.join(DOCS_DIR, "ads-config.js"));

const articles = JSON.parse(fs.readFileSync(path.join(__dirname, "content", "articles.json"), "utf8"));

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const SHARED_CSS = `
  :root {
    --bg: #f8fafc;
    --surface: #ffffff;
    --surface-2: #f1f5f9;
    --border: #e2e8f0;
    --text: #0f172a;
    --muted: #475569;
    --accent: #2563eb;
    --accent-dark: #1d4ed8;
    --accent-soft: #eff6ff;
    --green: #059669;
    --radius: 14px;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, Helvetica, Arial, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.7;
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
  }
  a { color: inherit; text-decoration: none; }
  .wrap { max-width: 1120px; margin: 0 auto; padding: 0 18px; }
  .wrap-narrow { max-width: 820px; margin: 0 auto; padding: 0 18px; }

  header.site-head {
    position: sticky; top: 0; z-index: 40;
    background: rgba(255,255,255,0.94);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border);
  }
  .nav-bar {
    display: flex; align-items: center; justify-content: space-between;
    gap: 16px; min-height: 62px; padding: 10px 0;
  }
  .brand { display: flex; align-items: center; gap: 10px; font-weight: 900; font-size: 18px; letter-spacing: -0.02em; }
  .brand-badge {
    width: 34px; height: 34px; border-radius: 9px;
    background: linear-gradient(135deg, var(--accent), #0ea5e9);
    color: #fff; display: grid; place-items: center; font-weight: 900; font-size: 15px;
  }
  .nav-links { display: flex; align-items: center; gap: 18px; font-size: 14px; font-weight: 600; color: var(--muted); flex-wrap: wrap; }
  .nav-links a:hover { color: var(--accent); }
  .pill-btn {
    background: var(--accent); color: #fff !important; padding: 8px 14px; border-radius: 9px;
    font-size: 13px; font-weight: 700; display: inline-flex; align-items: center; gap: 6px;
  }
  .pill-btn:hover { background: var(--accent-dark); }

  .ad-slot {
    display: none;
    justify-content: center;
    align-items: center;
    margin: 20px auto;
    min-height: 90px;
    max-width: 100%;
    overflow: hidden;
  }

  .hero {
    padding: 44px 0 32px;
    border-bottom: 1px solid var(--border);
    background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
  }
  .hero h1 { font-size: clamp(28px, 4.4vw, 44px); line-height: 1.12; font-weight: 900; letter-spacing: -0.03em; max-width: 780px; }
  .hero p { color: var(--muted); margin-top: 12px; max-width: 660px; font-size: 16px; }
  .search-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; align-items: center; }
  .search-input {
    flex: 1; min-width: 220px; max-width: 420px; padding: 11px 14px;
    border-radius: 10px; border: 1px solid var(--border); background: #fff; font-size: 14px; color: var(--text);
  }
  .cat-bar { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
  .cat-btn {
    padding: 7px 13px; border-radius: 999px; font-size: 13px; font-weight: 600;
    border: 1px solid var(--border); background: #fff; color: var(--muted); cursor: pointer;
  }
  .cat-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }

  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; margin: 28px 0 48px; }
  .card {
    background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px;
    transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
  }
  .card:hover { transform: translateY(-2px); border-color: #93c5fd; box-shadow: 0 12px 26px rgba(15,23,42,0.06); }
  .tag {
    display: inline-block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em;
    background: var(--accent-soft); color: var(--accent); padding: 4px 10px; border-radius: 999px;
  }
  .card h2 { font-size: 19px; line-height: 1.3; font-weight: 800; margin-top: 10px; }
  .card p { font-size: 14px; color: var(--muted); margin-top: 8px; }
  .meta { font-size: 12px; color: var(--muted); display: flex; justify-content: space-between; align-items: center; gap: 10px; border-top: 1px solid var(--border); padding-top: 12px; }
  .read-more { color: var(--accent); font-weight: 700; }

  .tools-banner {
    background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%);
    color: #fff; border-radius: 16px; padding: 26px; margin: 28px 0;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px;
  }
  .tools-banner h2 { font-size: 22px; font-weight: 800; }
  .tools-banner p { color: #cbd5e1; font-size: 14px; margin-top: 6px; max-width: 600px; }

  /* Article Layout */
  article.post { background: #fff; border: 1px solid var(--border); border-radius: 16px; padding: 30px; margin: 24px 0 40px; }
  .breadcrumb { font-size: 13px; color: var(--muted); margin-bottom: 14px; }
  .breadcrumb a { color: var(--accent); }
  article.post h1 { font-size: clamp(26px, 4vw, 38px); line-height: 1.15; font-weight: 900; letter-spacing: -0.025em; margin-top: 10px; }
  .post-meta { font-size: 13px; color: var(--muted); margin: 12px 0 22px; display: flex; flex-wrap: wrap; gap: 14px; border-bottom: 1px solid var(--border); padding-bottom: 16px; }
  .toc { background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; padding: 16px 20px; margin-bottom: 24px; }
  .toc strong { display: block; font-size: 13px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); margin-bottom: 8px; }
  .toc ul { padding-left: 18px; display: grid; gap: 6px; font-size: 14px; }
  .toc a { color: var(--accent); font-weight: 600; }
  .post-body h2 { font-size: 23px; font-weight: 800; margin: 28px 0 12px; letter-spacing: -0.015em; }
  .post-body h3 { font-size: 18px; font-weight: 700; margin: 20px 0 8px; }
  .post-body p { margin-bottom: 16px; color: #1e293b; }
  .post-body ul, .post-body ol { margin: 0 0 18px 22px; display: grid; gap: 8px; color: #1e293b; }
  .callout { background: var(--accent-soft); border-left: 4px solid var(--accent); border-radius: 8px; padding: 14px 16px; margin: 18px 0; font-size: 15px; }
  .faq-box { margin-top: 30px; border-top: 1px solid var(--border); padding-top: 22px; }
  .faq-item { background: var(--surface-2); border: 1px solid var(--border); border-radius: 10px; padding: 14px 16px; margin-bottom: 10px; }
  .faq-item h3 { font-size: 16px; margin: 0 0 6px; }
  .faq-item p { margin: 0; font-size: 14px; color: var(--muted); }
  .related-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 14px; margin-top: 14px; }

  footer.site-foot {
    border-top: 1px solid var(--border); background: #fff; padding: 28px 0; margin-top: 40px;
    font-size: 13px; color: var(--muted);
  }
  .foot-inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 14px; align-items: center; }
  .foot-links { display: flex; gap: 16px; flex-wrap: wrap; }
  .foot-links a:hover { color: var(--accent); }

  @media (max-width: 640px) {
    article.post { padding: 18px; }
    .nav-links { gap: 12px; font-size: 13px; }
  }
`;

function layout({ title, description, canonical, body, jsonLd = "", depth = "" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="google-site-verification" content="jTE04Hhr6sGJfiHPIvWyr3CoVO6ueSScG8ELfiPwULk" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${esc(canonical)}" />
  <link rel="alternate" type="application/rss+xml" title="${esc(SITE_NAME)} RSS Feed" href="${SITE_URL}/feed.xml" />
  <meta property="og:type" content="${canonical.includes("/posts/") ? "article" : "website"}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:site_name" content="${esc(SITE_NAME)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <style>${SHARED_CSS}</style>
  ${jsonLd ? `<script type="application/ld+json">${jsonLd}</script>` : ""}
</head>
<body>
  <header class="site-head">
    <div class="wrap nav-bar">
      <a href="${depth}index.html" class="brand">
        <span class="brand-badge">P</span>
        <span>${SITE_NAME}</span>
      </a>
      <nav class="nav-links">
        <a href="${depth}index.html">Articles</a>
        <a href="${depth}tools.html">Free Tools</a>
        <a href="${depth}about.html">About</a>
        <a href="${depth}feed.xml">RSS</a>
        <a href="${depth}tools.html" class="pill-btn">AI &amp; Rate Calculators</a>
      </nav>
    </div>
  </header>

  <div class="wrap">
    <div id="ad-slot-top" class="ad-slot" aria-label="Advertisement"></div>
  </div>

  ${body}

  <footer class="site-foot">
    <div class="wrap foot-inner">
      <div>&copy; 2026–2027 ${SITE_NAME} · Independent AI Workflows, Tech Fixes &amp; Free Web Tools</div>
      <div class="foot-links">
        <a href="${depth}about.html">About</a>
        <a href="${depth}privacy.html">Privacy Policy</a>
        <a href="${depth}contact.html">Contact</a>
        <a href="${depth}sitemap.xml">Sitemap</a>
        <a href="${depth}feed.xml">RSS Feed</a>
      </div>
    </div>
  </footer>

  <script src="${depth}ads-config.js" defer></script>
  <script data-cfasync="false" src="https://abscloud.org/1/ece63a39e86ca99227bfb17c0212c285"></script>
  <script data-cfasync="false" src="https://bauval.org/14/481049f3841e0c53537c2acae78c6e6d"></script>
</body>
</html>`;
}

const NATIVE_AD_HTML = `<div id="ad-slot-native" class="ad-slot" style="display:block;min-height:90px;margin:22px auto;" aria-label="Sponsored"><div id="container-26d18c91e9f49862832262716da8c710"></div><script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/26d18c91e9f49862832262716da8c710"></script></div>`;

// 1. Build Individual Article Pages
articles.forEach((art, idx) => {
  const canonical = `${SITE_URL}/posts/${art.slug}.html`;
  const related = articles.filter(a => a.slug !== art.slug).slice(0, 3);

  const tocHtml = art.sections.map((s, i) => `<li><a href="#sec-${i + 1}">${esc(s.heading)}</a></li>`).join("");

  const sectionsHtml = art.sections.map((s, i) => {
    const midAd = i === 1 ? `${NATIVE_AD_HTML}` : "";
    const bulletsHtml = s.bullets && s.bullets.length
      ? `<ul>${s.bullets.map(b => `<li>${b}</li>`).join("")}</ul>`
      : "";
    const tipHtml = s.tip ? `<div class="callout"><strong>Pro Tip:</strong> ${esc(s.tip)}</div>` : "";
    return `
      <section id="sec-${i + 1}">
        <h2>${esc(s.heading)}</h2>
        ${s.paragraphs.map(p => `<p>${p}</p>`).join("")}
        ${bulletsHtml}
        ${tipHtml}
      </section>
      ${midAd}
    `;
  }).join("");

  const faqHtml = art.faqs && art.faqs.length ? `
    <div class="faq-box">
      <h2>Frequently Asked Questions</h2>
      ${art.faqs.map(f => `
        <div class="faq-item">
          <h3>${esc(f.q)}</h3>
          <p>${esc(f.a)}</p>
        </div>
      `).join("")}
    </div>
  ` : "";

  const jsonLd = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: art.title,
      description: art.description,
      datePublished: art.date,
      dateModified: art.date,
      author: { "@type": "Organization", name: SITE_NAME },
      publisher: { "@type": "Organization", name: SITE_NAME },
      mainEntityOfPage: canonical
    },
    ...(art.faqs && art.faqs.length ? [{
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: art.faqs.map(f => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    }] : [])
  ]);

  const body = `
    <main class="wrap-narrow">
      <article class="post">
        <div class="breadcrumb"><a href="../index.html">Home</a> &rsaquo; <span>${esc(art.category)}</span></div>
        <span class="tag">${esc(art.category)}</span>
        <h1>${esc(art.title)}</h1>
        <div class="post-meta">
          <span>Published: ${esc(art.date)}</span>
          <span>Reading time: ${esc(art.readTime)}</span>
          <span>Updated for 2027</span>
        </div>

        <div class="toc">
          <strong>In This Guide</strong>
          <ul>${tocHtml}</ul>
        </div>

        <div class="post-body">
          <p><strong>Quick Answer:</strong> ${esc(art.quickAnswer)}</p>
          ${sectionsHtml}
          <div class="callout">
            <strong>Try Our Free Interactive Tools:</strong> Need to calculate AI API costs, check SEO word counts, or convert freelance project rates? <a href="../tools.html" style="color:var(--accent);font-weight:700;text-decoration:underline;">Open our free web calculators &rarr;</a>
          </div>
          ${faqHtml}
        </div>
      </article>

      <section style="margin-bottom:44px;">
        <h2 style="font-size:20px;font-weight:800;">Keep Reading — Related Guides</h2>
        <div class="related-grid">
          ${related.map(r => `
            <a href="./${r.slug}.html" class="card">
              <div>
                <span class="tag">${esc(r.category)}</span>
                <h2 style="font-size:16px;">${esc(r.title)}</h2>
              </div>
              <div class="meta"><span>${esc(r.readTime)}</span><span class="read-more">Read &rarr;</span></div>
            </a>
          `).join("")}
        </div>
      </section>
    </main>
  `;

  fs.writeFileSync(
    path.join(POSTS_DIR, `${art.slug}.html`),
    layout({
      title: `${art.title} | ${SITE_NAME}`,
      description: art.description,
      canonical,
      body,
      jsonLd,
      depth: "../"
    })
  );
});

// 2. Build Homepage (docs/index.html)
const categories = ["All", ...Array.from(new Set(articles.map(a => a.category)))];
const homeJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  description: SITE_TAGLINE
});

const homeBody = `
  <section class="hero">
    <div class="wrap">
      <span class="tag">Updated Daily · 2027 Tech &amp; AI Playbooks</span>
      <h1 style="margin-top:12px;">Actionable AI Workflows, Fast Tech Fixes &amp; Free Online Calculators.</h1>
      <p>No fluff, no paywalls. Step-by-step guides tested for speed, real productivity workflows, and free browser tools that run locally with zero sign-up.</p>
      <div class="search-row">
        <input id="searchBox" class="search-input" type="search" placeholder="Search guides (e.g., AI tools, Windows fix, freelance rate, SEO)..." />
        <a href="./tools.html" class="pill-btn" style="padding:11px 16px;">Open 3 Free Web Tools &rarr;</a>
      </div>
      <div class="cat-bar" id="catBar">
        ${categories.map((c, i) => `<button type="button" class="cat-btn ${i === 0 ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>
    </div>
  </section>

  <main class="wrap">
    <div class="tools-banner">
      <div>
        <h2>Free Browser Tools (Zero Sign-Up Required)</h2>
        <p>Calculate exact OpenAI/Claude/Gemini token costs, check SEO word &amp; reading-time scores, or convert annual salary into freelance project pricing in seconds.</p>
      </div>
      <a href="./tools.html" class="pill-btn" style="background:#10b981;color:#052e16 !important;padding:12px 18px;">Launch Free Calculators &rarr;</a>
    </div>

    ${NATIVE_AD_HTML}

    <div id="articleGrid" class="grid">
      ${articles.map(a => `
        <a href="./posts/${a.slug}.html" class="card post-card" data-cat="${esc(a.category)}" data-text="${esc((a.title + " " + a.description + " " + a.category).toLowerCase())}">
          <div>
            <span class="tag">${esc(a.category)}</span>
            <h2>${esc(a.title)}</h2>
            <p>${esc(a.description)}</p>
          </div>
          <div class="meta">
            <span>${esc(a.date)} · ${esc(a.readTime)}</span>
            <span class="read-more">Read Guide &rarr;</span>
          </div>
        </a>
      `).join("")}
    </div>
  </main>

  <script>
    (function() {
      let activeCat = "All";
      const cards = Array.from(document.querySelectorAll(".post-card"));
      const searchBox = document.getElementById("searchBox");

      function filter() {
        const q = (searchBox.value || "").trim().toLowerCase();
        cards.forEach(c => {
          const catOk = activeCat === "All" || c.dataset.cat === activeCat;
          const txtOk = !q || c.dataset.text.includes(q);
          c.style.display = (catOk && txtOk) ? "flex" : "none";
        });
      }

      document.querySelectorAll(".cat-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          activeCat = btn.dataset.cat;
          filter();
        });
      });
      searchBox.addEventListener("input", filter);
    })();
  </script>
`;

fs.writeFileSync(
  path.join(DOCS_DIR, "index.html"),
  layout({
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: "Practical AI guides, step-by-step Windows & mobile tech fixes, remote income strategies, and free online calculators updated for 2027.",
    canonical: `${SITE_URL}/`,
    body: homeBody,
    jsonLd: homeJsonLd
  })
);

// 3. Build Interactive Free Tools Page (docs/tools.html) — High-Retention Traffic Magnet!
const toolsBody = `
  <main class="wrap" style="padding:28px 18px 44px;">
    <span class="tag">100% Free · Runs Locally In Your Browser</span>
    <h1 style="font-size:clamp(26px,4vw,38px);font-weight:900;margin-top:10px;">Free AI, SEO &amp; Freelance Calculators</h1>
    <p style="color:var(--muted);margin-top:8px;max-width:660px;">Bookmark this page — three fast everyday utilities built for writers, developers, and online freelancers.</p>

    ${NATIVE_AD_HTML}

    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(310px,1fr));">
      <!-- Tool 1: Word & SEO Counter -->
      <div class="card" style="justify-content:flex-start;">
        <div>
          <span class="tag">Tool 1 · SEO &amp; Writing</span>
          <h2>Instant Word, Character &amp; Read-Time Counter</h2>
          <p style="margin-bottom:12px;">Paste any blog draft, YouTube script, or essay to inspect word count, sentences, and estimated reading speed.</p>
          <textarea id="wcInput" rows="5" placeholder="Paste or type your text here..." style="width:100%;padding:10px;border:1px solid var(--border);border-radius:10px;font-family:inherit;font-size:14px;"></textarea>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:12px;">
            <div style="background:var(--surface-2);padding:10px;border-radius:8px;"><div style="font-size:11px;color:var(--muted);">Words</div><strong id="wcWords" style="font-size:20px;">0</strong></div>
            <div style="background:var(--surface-2);padding:10px;border-radius:8px;"><div style="font-size:11px;color:var(--muted);">Characters</div><strong id="wcChars" style="font-size:20px;">0</strong></div>
            <div style="background:var(--surface-2);padding:10px;border-radius:8px;"><div style="font-size:11px;color:var(--muted);">Reading Time</div><strong id="wcTime" style="font-size:20px;">0 min</strong></div>
            <div style="background:var(--surface-2);padding:10px;border-radius:8px;"><div style="font-size:11px;color:var(--muted);">Est. AI Tokens</div><strong id="wcTokens" style="font-size:20px;">0</strong></div>
          </div>
        </div>
      </div>

      <!-- Tool 2: AI API Cost Calculator -->
      <div class="card" style="justify-content:flex-start;">
        <div>
          <span class="tag">Tool 2 · AI Developers</span>
          <h2>AI API Monthly Token Cost Estimator</h2>
          <p style="margin-bottom:12px;">Estimate monthly LLM API bills before launching your app or automation workflow.</p>
          <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Model Tier</label>
          <select id="aiModel" style="width:100%;padding:9px;border:1px solid var(--border);border-radius:8px;margin-bottom:10px;">
            <option value="0.15,0.60">Fast Mini Tier ($0.15 in / $0.60 out per 1M)</option>
            <option value="2.50,10.00" selected>Standard Frontier Tier ($2.50 in / $10 out per 1M)</option>
            <option value="5.00,15.00">Deep Reasoning Tier ($5.00 in / $15 out per 1M)</option>
          </select>
          <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Daily Requests: <strong id="aiReqLbl" style="color:var(--text);">500 / day</strong></label>
          <input id="aiReq" type="range" min="50" max="10000" step="50" value="500" style="width:100%;margin-bottom:10px;" />
          <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Avg Input + Output Tokens / Request: <strong id="aiTokLbl" style="color:var(--text);">2,000</strong></label>
          <input id="aiTok" type="range" min="500" max="16000" step="500" value="2000" style="width:100%;margin-bottom:12px;" />
          <div style="background:var(--accent-soft);border:1px solid #bfdbfe;padding:14px;border-radius:10px;">
            <div style="font-size:12px;color:var(--muted);">Estimated Monthly API Cost</div>
            <div id="aiCostOut" style="font-size:28px;font-weight:900;color:var(--accent);">$131.25 / mo</div>
            <div id="aiVolOut" style="font-size:12px;color:var(--muted);margin-top:4px;">30.0M total tokens / month</div>
          </div>
        </div>
      </div>

      <!-- Tool 3: Freelance Hourly Rate Calculator -->
      <div class="card" style="justify-content:flex-start;">
        <div>
          <span class="tag">Tool 3 · Remote Income</span>
          <h2>Freelance Rate &amp; Monthly Income Calculator</h2>
          <p style="margin-bottom:12px;">Work backward from your monthly income goal to find the exact hourly and project rate to charge clients.</p>
          <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Target Monthly Take-Home ($ USD): <strong id="frGoalLbl" style="color:var(--text);">$3,000</strong></label>
          <input id="frGoal" type="range" min="500" max="15000" step="250" value="3000" style="width:100%;margin-bottom:10px;" />
          <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Billable Hours Per Week: <strong id="frHrsLbl" style="color:var(--text);">25 hrs</strong></label>
          <input id="frHrs" type="range" min="5" max="45" step="1" value="25" style="width:100%;margin-bottom:12px;" />
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div style="background:var(--surface-2);padding:12px;border-radius:10px;"><div style="font-size:11px;color:var(--muted);">Min Hourly Rate</div><strong id="frHourly" style="font-size:22px;color:var(--green);">$34/hr</strong></div>
            <div style="background:var(--surface-2);padding:12px;border-radius:10px;"><div style="font-size:11px;color:var(--muted);">10-Hr Project Quote</div><strong id="frProj" style="font-size:22px;color:var(--accent);">$340</strong></div>
          </div>
          <p style="font-size:12px;color:var(--muted);margin-top:10px;">Includes a 15% buffer for platform fees, payment conversion, and unpaid admin hours.</p>
        </div>
      </div>
    </div>
  </main>

  <script>
    const wcIn = document.getElementById("wcInput");
    wcIn.addEventListener("input", () => {
      const txt = wcIn.value.trim();
      const words = txt ? txt.split(/\\s+/).length : 0;
      document.getElementById("wcWords").textContent = words.toLocaleString();
      document.getElementById("wcChars").textContent = wcIn.value.length.toLocaleString();
      document.getElementById("wcTime").textContent = Math.max(1, Math.ceil(words / 220)) + " min";
      document.getElementById("wcTokens").textContent = Math.round(words * 1.33).toLocaleString();
    });

    function calcAi() {
      const [pin, pout] = document.getElementById("aiModel").value.split(",").map(Number);
      const req = Number(document.getElementById("aiReq").value);
      const tok = Number(document.getElementById("aiTok").value);
      document.getElementById("aiReqLbl").textContent = req.toLocaleString() + " / day";
      document.getElementById("aiTokLbl").textContent = tok.toLocaleString();
      const monthlyTokens = req * 30 * tok;
      const inTok = monthlyTokens * 0.7;
      const outTok = monthlyTokens * 0.3;
      const cost = (inTok / 1e6) * pin + (outTok / 1e6) * pout;
      document.getElementById("aiCostOut").textContent = "$" + cost.toFixed(2) + " / mo";
      document.getElementById("aiVolOut").textContent = (monthlyTokens / 1e6).toFixed(1) + "M total tokens / month";
    }
    ["aiModel", "aiReq", "aiTok"].forEach(id => document.getElementById(id).addEventListener("input", calcAi));
    calcAi();

    function calcFr() {
      const goal = Number(document.getElementById("frGoal").value);
      const hrs = Number(document.getElementById("frHrs").value);
      document.getElementById("frGoalLbl").textContent = "$" + goal.toLocaleString();
      document.getElementById("frHrsLbl").textContent = hrs + " hrs";
      const grossMonthly = goal / 0.85;
      const hourly = Math.ceil(grossMonthly / (hrs * 4.2));
      document.getElementById("frHourly").textContent = "$" + hourly + "/hr";
      document.getElementById("frProj").textContent = "$" + (hourly * 10).toLocaleString();
    }
    ["frGoal", "frHrs"].forEach(id => document.getElementById(id).addEventListener("input", calcFr));
    calcFr();
  </script>
`;

const extraTools = require("./extra-tools")({ fs, path, DOCS_DIR, SITE_URL, SITE_NAME, layout, NATIVE_AD_HTML });
const extraToolCardsHtml = `
  <div style="margin:18px 0 26px;">
    <h2 style="font-size:19px;font-weight:800;margin-bottom:12px;">Standalone High-Speed Browser Utilities</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;">
      ${extraTools.map(t => `
        <a href="./${t.slug}" class="card" style="padding:16px;">
          <div>
            <span class="tag">${esc(t.badge)}</span>
            <h2 style="font-size:16px;margin-top:8px;">${esc(t.shortTitle)}</h2>
            <p style="font-size:13px;">${esc(t.description)}</p>
          </div>
          <div class="meta"><span>Free Tool</span><span class="read-more">Open Tool &rarr;</span></div>
        </a>
      `).join("")}
    </div>
  </div>
`;

fs.writeFileSync(
  path.join(DOCS_DIR, "tools.html"),
  layout({
    title: `7 Free Online AI, Image, Password & Finance Tools | ${SITE_NAME}`,
    description: "7 free browser-based utilities: Image Compressor, Strong Password Generator, Loan EMI Calculator, Case Converter, Word Counter, AI Cost Estimator, and Freelance Rate Calculator.",
    canonical: `${SITE_URL}/tools.html`,
    body: toolsBody.replace('<div class="grid"', extraToolCardsHtml + '\n    <h2 style="font-size:19px;font-weight:800;margin-bottom:10px;">Instant Calculators</h2>\n    <div class="grid"')
  })
);

// 4. Trust Pages (About, Privacy Policy, Contact — required for Adsterra & Google Search)
fs.writeFileSync(
  path.join(DOCS_DIR, "about.html"),
  layout({
    title: `About ${SITE_NAME}`,
    description: "Learn about PromptPulse Daily, our editorial standards, and our free browser tools.",
    canonical: `${SITE_URL}/about.html`,
    body: `<main class="wrap-narrow"><article class="post"><h1>About ${SITE_NAME}</h1><p style="margin-top:14px;">${SITE_NAME} publishes practical, hype-free tutorials on modern AI tools, Windows and mobile performance fixes, digital freelancing, and everyday browser utilities. Every guide is structured for fast reading with clear steps and zero paywalls.</p><p style="margin-top:12px;">Our mission is simple: help students, developers, and independent creators save hours each week using free or low-cost technology.</p></article></main>`
  })
);

fs.writeFileSync(
  path.join(DOCS_DIR, "privacy.html"),
  layout({
    title: `Privacy Policy | ${SITE_NAME}`,
    description: "Privacy Policy, cookie notice, and advertising disclosure for PromptPulse Daily.",
    canonical: `${SITE_URL}/privacy.html`,
    body: `<main class="wrap-narrow"><article class="post"><h1>Privacy Policy</h1><p style="margin-top:14px;">Last updated: December 27, 2026.</p><p style="margin-top:12px;">${SITE_NAME} does not require account registration and does not store personal data entered into our browser-based calculators — all calculations run locally inside your browser.</p><h2 style="margin-top:20px;font-size:20px;">Third-Party Advertising &amp; Cookies</h2><p style="margin-top:8px;">To keep all guides and tools 100% free, we may display third-party advertisements (including Adsterra ad networks). Third-party ad partners may use cookies or anonymous device identifiers to measure impressions and deliver relevant ads in accordance with their own privacy policies.</p><h2 style="margin-top:20px;font-size:20px;">Contact</h2><p style="margin-top:8px;">For privacy or copyright inquiries, email <a href="mailto:rindhaseeb4@gmail.com" style="color:var(--accent);text-decoration:underline;">rindhaseeb4@gmail.com</a>.</p></article></main>`
  })
);

fs.writeFileSync(
  path.join(DOCS_DIR, "contact.html"),
  layout({
    title: `Contact | ${SITE_NAME}`,
    description: "Contact PromptPulse Daily for corrections, tool requests, or sponsorships.",
    canonical: `${SITE_URL}/contact.html`,
    body: `<main class="wrap-narrow"><article class="post"><h1>Contact Us</h1><p style="margin-top:14px;">Have a guide topic you want us to cover, a bug to report in our free calculators, or a sponsorship question?</p><p style="margin-top:12px;">Email our editorial desk directly at <a href="mailto:rindhaseeb4@gmail.com" style="color:var(--accent);font-weight:700;text-decoration:underline;">rindhaseeb4@gmail.com</a>.</p></article></main>`
  })
);

// 5. Generate sitemap.xml, robots.txt, and feed.xml (RSS 2.0)
const today = "2026-12-27";
const urls = [
  { loc: `${SITE_URL}/`, priority: "1.0" },
  { loc: `${SITE_URL}/tools.html`, priority: "0.95" },
  ...extraTools.map(t => ({ loc: `${SITE_URL}/${t.slug}`, priority: "0.95", lastmod: today })),
  { loc: `${SITE_URL}/about.html`, priority: "0.5" },
  { loc: `${SITE_URL}/privacy.html`, priority: "0.4" },
  { loc: `${SITE_URL}/contact.html`, priority: "0.4" },
  ...articles.map(a => ({ loc: `${SITE_URL}/posts/${a.slug}.html`, priority: "0.85", lastmod: a.date }))
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod || today}</lastmod><priority>${u.priority}</priority></url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(DOCS_DIR, "sitemap.xml"), sitemapXml);

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(DOCS_DIR, "robots.txt"), robotsTxt);

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(SITE_NAME)}</title>
    <link>${SITE_URL}/</link>
    <description>${esc(SITE_TAGLINE)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${articles.map(a => `    <item>
      <title>${esc(a.title)}</title>
      <link>${SITE_URL}/posts/${a.slug}.html</link>
      <guid>${SITE_URL}/posts/${a.slug}.html</guid>
      <pubDate>${new Date(a.date + "T08:00:00Z").toUTCString()}</pubDate>
      <description>${esc(a.description)}</description>
    </item>`).join("\n")}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(DOCS_DIR, "feed.xml"), rssXml);

console.log(`Built ${articles.length} articles + tools + trust pages + sitemap.xml + robots.txt + feed.xml into /docs`);
