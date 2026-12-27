/**
 * Dedicated Standalone High-RPM SEO Tool Pages Generator
 * Imported by build.js to emit 4 standalone tool pages + sitemap entries.
 */
module.exports = function buildExtraTools({ fs, path, DOCS_DIR, SITE_URL, SITE_NAME, layout, NATIVE_AD_HTML }) {
  const TOOL_PAGES = [
    {
      slug: "image-compressor.html",
      title: `Free Online Image Compressor (Reduce JPG, PNG & WebP Size Locally) | ${SITE_NAME}`,
      shortTitle: "Image Compressor (JPG / PNG / WebP)",
      badge: "Zero Upload · 100% Private",
      description: "Compress JPG, PNG, and WebP images under 100KB or 500KB directly in your browser with zero server uploads, zero watermarks, and instant download.",
      body: `
        <main class="wrap-narrow" style="padding:26px 18px 44px;">
          <div class="breadcrumb"><a href="./index.html">Home</a> &rsaquo; <a href="./tools.html">Free Tools</a> &rsaquo; Image Compressor</div>
          <article class="post" style="margin-top:10px;">
            <span class="tag">100% Browser-Side · Zero Server Upload</span>
            <h1>Free Online Image Compressor (JPG, PNG &amp; WebP)</h1>
            <p style="color:var(--muted);margin:10px 0 18px;">Shrink large photos under 100KB, 200KB, or 500KB for job portals, visas, and fast websites. Your images never leave your phone or computer.</p>

            <div style="background:var(--surface-2);border:2px dashed var(--border);border-radius:14px;padding:22px;text-align:center;">
              <input id="imgFile" type="file" accept="image/*" style="display:block;margin:0 auto 14px;max-width:100%;" />
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;text-align:left;margin-top:12px;">
                <div>
                  <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Quality: <strong id="qVal" style="color:var(--text);">75%</strong></label>
                  <input id="qRange" type="range" min="10" max="95" value="75" style="width:100%;" />
                </div>
                <div>
                  <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Max Width (px): <strong id="wVal" style="color:var(--text);">1600px</strong></label>
                  <input id="wRange" type="range" min="400" max="3000" step="100" value="1600" style="width:100%;" />
                </div>
                <div>
                  <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Output Format</label>
                  <select id="fmtSel" style="width:100%;padding:8px;border:1px solid var(--border);border-radius:8px;background:#fff;">
                    <option value="image/jpeg">JPEG (.jpg — smallest for photos)</option>
                    <option value="image/webp">WebP (.webp — best for websites)</option>
                    <option value="image/png">PNG (.png — lossless)</option>
                  </select>
                </div>
              </div>
              <button id="compressBtn" type="button" class="pill-btn" style="margin-top:16px;padding:11px 22px;border:none;cursor:pointer;">Compress Image Now &rarr;</button>
            </div>

            <div id="imgResult" style="display:none;margin-top:18px;background:var(--accent-soft);border:1px solid #bfdbfe;border-radius:12px;padding:16px;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
                <div>
                  <div style="font-size:13px;color:var(--muted);">Original: <strong id="origSz" style="color:var(--text);">-</strong> &rarr; Compressed: <strong id="newSz" style="color:var(--green);">-</strong> (<strong id="savePct" style="color:var(--accent);">-</strong>)</div>
                </div>
                <a id="dlLink" download="compressed-image.jpg" class="pill-btn" style="background:var(--green);">Download Compressed Image &darr;</a>
              </div>
              <img id="previewImg" alt="Compressed preview" style="max-width:100%;max-height:280px;border-radius:10px;margin-top:12px;border:1px solid var(--border);" />
            </div>

            ${NATIVE_AD_HTML}

            <div class="faq-box">
              <h2>Frequently Asked Questions</h2>
              <div class="faq-item"><h3>Are my photos uploaded to any server?</h3><p>No. Compression runs 100% locally inside your browser using HTML5 Canvas, so sensitive IDs, passports, and private photos stay completely on your device.</p></div>
              <div class="faq-item"><h3>How do I get an image under 100KB?</h3><p>Select JPEG or WebP, lower Max Width to 1000px–1200px, and slide Quality down to 60–70% until the compressed size hits your target.</p></div>
            </div>
          </article>
        </main>
        <script>
          const qRange = document.getElementById("qRange");
          const wRange = document.getElementById("wRange");
          qRange.addEventListener("input", () => document.getElementById("qVal").textContent = qRange.value + "%");
          wRange.addEventListener("input", () => document.getElementById("wVal").textContent = wRange.value + "px");
          function fmtBytes(b) { return b < 1024 ? b + " B" : b < 1048576 ? (b / 1024).toFixed(1) + " KB" : (b / 1048576).toFixed(2) + " MB"; }
          let lastObjUrl = null;
          document.getElementById("compressBtn").addEventListener("click", () => {
            const file = document.getElementById("imgFile").files[0];
            if (!file) { alert("Please select an image file first."); return; }
            const reader = new FileReader();
            reader.onload = (ev) => {
              const img = new Image();
              img.onload = () => {
                const maxW = Number(wRange.value);
                const scale = img.width > maxW ? maxW / img.width : 1;
                const canvas = document.createElement("canvas");
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                const mime = document.getElementById("fmtSel").value;
                const ext = mime === "image/webp" ? "webp" : mime === "image/png" ? "png" : "jpg";
                canvas.toBlob((blob) => {
                  if (!blob) return;
                  if (lastObjUrl) URL.revokeObjectURL(lastObjUrl);
                  lastObjUrl = URL.createObjectURL(blob);
                  document.getElementById("origSz").textContent = fmtBytes(file.size);
                  document.getElementById("newSz").textContent = fmtBytes(blob.size);
                  const saved = Math.max(0, Math.round((1 - blob.size / file.size) * 100));
                  document.getElementById("savePct").textContent = saved + "% smaller";
                  const dl = document.getElementById("dlLink");
                  dl.href = lastObjUrl;
                  dl.download = (file.name.replace(/\\.[^.]+$/, "") || "image") + "-compressed." + ext;
                  document.getElementById("previewImg").src = lastObjUrl;
                  document.getElementById("imgResult").style.display = "block";
                }, mime, Number(qRange.value) / 100);
              };
              img.src = ev.target.result;
            };
            reader.readAsDataURL(file);
          });
        </script>
      `
    },
    {
      slug: "password-generator.html",
      title: `Free Strong Password Generator & Security Checker (Offline Crypto) | ${SITE_NAME}`,
      shortTitle: "Strong Password Generator",
      badge: "Web Crypto · Zero Tracking",
      description: "Generate unbreakable random passwords up to 64 characters locally in your browser using cryptographic randomness with instant entropy strength rating.",
      body: `
        <main class="wrap-narrow" style="padding:26px 18px 44px;">
          <div class="breadcrumb"><a href="./index.html">Home</a> &rsaquo; <a href="./tools.html">Free Tools</a> &rsaquo; Password Generator</div>
          <article class="post" style="margin-top:10px;">
            <span class="tag">Cryptographically Secure · Runs Locally</span>
            <h1>Free Strong Password Generator</h1>
            <p style="color:var(--muted);margin:10px 0 18px;">Create random, high-entropy passwords for Gmail, banking, Wi-Fi routers, and developer accounts using your browser's native Web Crypto API.</p>

            <div style="background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:20px;">
              <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
                <input id="pwOut" type="text" readonly style="flex:1;min-width:200px;padding:12px 14px;border-radius:10px;border:1px solid var(--border);background:#fff;font-family:monospace;font-size:17px;font-weight:700;" />
                <button id="pwCopy" type="button" class="pill-btn" style="padding:12px 18px;border:none;cursor:pointer;">Copy</button>
                <button id="pwGen" type="button" class="pill-btn" style="background:var(--green);padding:12px 18px;border:none;cursor:pointer;">New Password</button>
              </div>
              <div id="pwStrength" style="margin-top:10px;font-size:13px;font-weight:700;color:var(--green);">Strength: Very Strong</div>

              <div style="margin-top:16px;">
                <label style="display:block;font-size:13px;font-weight:700;color:var(--muted);margin-bottom:6px;">Length: <strong id="pwLenLbl" style="color:var(--text);">18 characters</strong></label>
                <input id="pwLen" type="range" min="8" max="64" value="18" style="width:100%;" />
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:14px;font-size:14px;">
                <label><input id="optUpper" type="checkbox" checked /> Uppercase (A-Z)</label>
                <label><input id="optLower" type="checkbox" checked /> Lowercase (a-z)</label>
                <label><input id="optNum" type="checkbox" checked /> Numbers (0-9)</label>
                <label><input id="optSym" type="checkbox" checked /> Symbols (!@#$%)</label>
              </div>
            </div>

            ${NATIVE_AD_HTML}

            <div class="faq-box">
              <h2>Password Security FAQ</h2>
              <div class="faq-item"><h3>Does this website save or transmit my generated passwords?</h3><p>Never. Every character is generated locally via <code>window.crypto.getRandomValues()</code> with zero network calls.</p></div>
              <div class="faq-item"><h3>How long should a safe password be in 2027?</h3><p>Use at least 16 random characters with mixed letters, numbers, and symbols for important accounts, and store them in a trusted password manager (Bitwarden, Apple Passwords, or Google Password Manager).</p></div>
            </div>
          </article>
        </main>
        <script>
          function makePw() {
            const len = Number(document.getElementById("pwLen").value);
            document.getElementById("pwLenLbl").textContent = len + " characters";
            let pool = "";
            if (document.getElementById("optUpper").checked) pool += "ABCDEFGHJKLMNPQRSTUVWXYZ";
            if (document.getElementById("optLower").checked) pool += "abcdefghijkmnopqrstuvwxyz";
            if (document.getElementById("optNum").checked) pool += "23456789";
            if (document.getElementById("optSym").checked) pool += "!@#$%^&*-_=+?";
            if (!pool) pool = "abcdefghijkmnopqrstuvwxyz23456789";
            const arr = new Uint32Array(len);
            window.crypto.getRandomValues(arr);
            let out = "";
            for (let i = 0; i < len; i++) out += pool[arr[i] % pool.length];
            document.getElementById("pwOut").value = out;
            const entropy = Math.round(len * Math.log2(pool.length));
            const label = entropy >= 95 ? "Unbreakable (" + entropy + " bits)" : entropy >= 70 ? "Very Strong (" + entropy + " bits)" : entropy >= 50 ? "Good (" + entropy + " bits)" : "Weak (" + entropy + " bits)";
            document.getElementById("pwStrength").textContent = "Strength: " + label;
          }
          ["pwLen", "optUpper", "optLower", "optNum", "optSym"].forEach(id => document.getElementById(id).addEventListener("input", makePw));
          document.getElementById("pwGen").addEventListener("click", makePw);
          document.getElementById("pwCopy").addEventListener("click", () => {
            navigator.clipboard?.writeText(document.getElementById("pwOut").value);
            const btn = document.getElementById("pwCopy");
            btn.textContent = "Copied!";
            setTimeout(() => btn.textContent = "Copy", 1500);
          });
          makePw();
        </script>
      `
    },
    {
      slug: "loan-emi-calculator.html",
      title: `Free Loan & Monthly EMI Calculator (USD, GBP, AED, PKR, INR) | ${SITE_NAME}`,
      shortTitle: "Loan, Mortgage & EMI Calculator",
      badge: "Multi-Currency · Instant Breakdown",
      description: "Calculate exact monthly loan payments, total interest cost, and principal-to-interest ratio for home mortgages, car loans, and personal loans.",
      body: `
        <main class="wrap-narrow" style="padding:26px 18px 44px;">
          <div class="breadcrumb"><a href="./index.html">Home</a> &rsaquo; <a href="./tools.html">Free Tools</a> &rsaquo; Loan &amp; EMI Calculator</div>
          <article class="post" style="margin-top:10px;">
            <span class="tag">Finance Utility · 5 Currencies</span>
            <h1>Loan, Mortgage &amp; Monthly EMI Calculator</h1>
            <p style="color:var(--muted);margin:10px 0 18px;">Check your exact monthly installment and total interest paid before signing any mortgage, auto loan, or business financing agreement.</p>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;background:var(--surface-2);border:1px solid var(--border);border-radius:14px;padding:20px;">
              <div>
                <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Currency</label>
                <select id="curSel" style="width:100%;padding:9px;border:1px solid var(--border);border-radius:8px;background:#fff;margin-bottom:12px;">
                  <option value="$" selected>USD ($)</option>
                  <option value="£">GBP (£)</option>
                  <option value="AED ">AED (Dirham)</option>
                  <option value="PKR ">PKR (Rupee)</option>
                  <option value="₹">INR (₹)</option>
                </select>
                <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Loan Amount: <strong id="amtLbl" style="color:var(--text);">$25,000</strong></label>
                <input id="loanAmt" type="number" min="100" step="500" value="25000" style="width:100%;padding:9px;border:1px solid var(--border);border-radius:8px;margin-bottom:12px;" />
                <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Annual Interest Rate (%): <strong id="rateLbl" style="color:var(--text);">7.5%</strong></label>
                <input id="loanRate" type="range" min="1" max="30" step="0.25" value="7.5" style="width:100%;margin-bottom:12px;" />
                <label style="display:block;font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px;">Loan Term: <strong id="yrLbl" style="color:var(--text);">5 years (60 months)</strong></label>
                <input id="loanYrs" type="range" min="1" max="30" step="1" value="5" style="width:100%;" />
              </div>

              <div style="background:#fff;border:1px solid var(--border);border-radius:12px;padding:18px;display:flex;flex-direction:column;justify-content:center;gap:12px;">
                <div>
                  <div style="font-size:12px;color:var(--muted);text-transform:uppercase;font-weight:700;">Monthly Payment (EMI)</div>
                  <div id="emiOut" style="font-size:34px;font-weight:900;color:var(--accent);">$500.95</div>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;border-top:1px solid var(--border);padding-top:12px;">
                  <div><div style="font-size:11px;color:var(--muted);">Total Interest</div><strong id="intOut" style="font-size:17px;color:#dc2626;">$5,057</strong></div>
                  <div><div style="font-size:11px;color:var(--muted);">Total Repayment</div><strong id="totOut" style="font-size:17px;color:var(--text);">$30,057</strong></div>
                </div>
              </div>
            </div>

            ${NATIVE_AD_HTML}

            <div class="faq-box">
              <h2>How Monthly EMI Is Calculated</h2>
              <div class="faq-item"><h3>What formula does this calculator use?</h3><p>It uses the standard bank amortization formula: EMI = P &times; r &times; (1 + r)^n / ((1 + r)^n - 1), where P is principal, r is monthly interest rate, and n is total monthly payments.</p></div>
              <div class="faq-item"><h3>How can I reduce total loan interest?</h3><p>Shortening the tenure by even 1–2 years or making one extra principal payment per year cuts total lifetime interest dramatically.</p></div>
            </div>
          </article>
        </main>
        <script>
          function calcEmi() {
            const cur = document.getElementById("curSel").value;
            const P = Math.max(100, Number(document.getElementById("loanAmt").value) || 0);
            const annual = Number(document.getElementById("loanRate").value);
            const yrs = Number(document.getElementById("loanYrs").value);
            const n = yrs * 12;
            const r = annual / 12 / 100;
            const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            const total = emi * n;
            const interest = total - P;
            document.getElementById("amtLbl").textContent = cur + P.toLocaleString();
            document.getElementById("rateLbl").textContent = annual.toFixed(2) + "%";
            document.getElementById("yrLbl").textContent = yrs + " years (" + n + " months)";
            document.getElementById("emiOut").textContent = cur + Math.round(emi).toLocaleString();
            document.getElementById("intOut").textContent = cur + Math.round(interest).toLocaleString();
            document.getElementById("totOut").textContent = cur + Math.round(total).toLocaleString();
          }
          ["curSel", "loanAmt", "loanRate", "loanYrs"].forEach(id => document.getElementById(id).addEventListener("input", calcEmi));
          calcEmi();
        </script>
      `
    },
    {
      slug: "case-converter.html",
      title: `Free Text Case Converter & Duplicate Line Remover Online | ${SITE_NAME}`,
      shortTitle: "Text Case Converter & Cleaner",
      badge: "Instant Formatting · 1-Click Copy",
      description: "Convert text between UPPERCASE, lowercase, Title Case, Sentence case, strip extra spaces, and remove duplicate lines instantly in one click.",
      body: `
        <main class="wrap-narrow" style="padding:26px 18px 44px;">
          <div class="breadcrumb"><a href="./index.html">Home</a> &rsaquo; <a href="./tools.html">Free Tools</a> &rsaquo; Case Converter</div>
          <article class="post" style="margin-top:10px;">
            <span class="tag">Writing &amp; Data Utility</span>
            <h1>Text Case Converter &amp; Duplicate Line Remover</h1>
            <p style="color:var(--muted);margin:10px 0 16px;">Clean up messy copied lists, fix accidental Caps Lock paragraphs, format blog titles, and deduplicate email/keyword lists in one tap.</p>

            <textarea id="txtArea" rows="7" placeholder="Paste your text or list here..." style="width:100%;padding:12px;border:1px solid var(--border);border-radius:12px;font-family:inherit;font-size:15px;"></textarea>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
              <button type="button" class="cat-btn" data-op="upper">UPPERCASE</button>
              <button type="button" class="cat-btn" data-op="lower">lowercase</button>
              <button type="button" class="cat-btn" data-op="title">Title Case</button>
              <button type="button" class="cat-btn" data-op="sentence">Sentence case</button>
              <button type="button" class="cat-btn" data-op="dedupe">Remove Duplicate Lines</button>
              <button type="button" class="cat-btn" data-op="trim">Clean Extra Spaces</button>
              <button type="button" id="txtCopy" class="pill-btn" style="border:none;cursor:pointer;">Copy Result</button>
            </div>
            <div id="txtStats" style="margin-top:10px;font-size:13px;color:var(--muted);">0 words · 0 characters · 0 lines</div>

            ${NATIVE_AD_HTML}

            <div class="faq-box">
              <h2>Common Uses</h2>
              <div class="faq-item"><h3>Can I remove duplicate emails or keywords from a big list?</h3><p>Yes. Paste your list (one item per line) and click Remove Duplicate Lines — it strips empty blanks and exact duplicates instantly without uploading your data.</p></div>
            </div>
          </article>
        </main>
        <script>
          const ta = document.getElementById("txtArea");
          function updStats() {
            const v = ta.value;
            const w = v.trim() ? v.trim().split(/\\s+/).length : 0;
            const l = v ? v.split(/\\r?\\n/).length : 0;
            document.getElementById("txtStats").textContent = w + " words · " + v.length + " characters · " + l + " lines";
          }
          ta.addEventListener("input", updStats);
          document.querySelectorAll("[data-op]").forEach(b => {
            b.addEventListener("click", () => {
              const op = b.getAttribute("data-op");
              let v = ta.value;
              if (op === "upper") v = v.toUpperCase();
              else if (op === "lower") v = v.toLowerCase();
              else if (op === "title") v = v.toLowerCase().replace(/\\b\\w/g, c => c.toUpperCase());
              else if (op === "sentence") v = v.toLowerCase().replace(/(^\\s*\\w|[.!?]\\s+\\w)/g, c => c.toUpperCase());
              else if (op === "dedupe") v = Array.from(new Set(v.split(/\\r?\\n/).map(x => x.trim()).filter(Boolean))).join("\\n");
              else if (op === "trim") v = v.replace(/[ \\t]+/g, " ").replace(/\\n{3,}/g, "\\n\\n").trim();
              ta.value = v;
              updStats();
            });
          });
          document.getElementById("txtCopy").addEventListener("click", () => {
            navigator.clipboard?.writeText(ta.value);
            const btn = document.getElementById("txtCopy");
            btn.textContent = "Copied!";
            setTimeout(() => btn.textContent = "Copy Result", 1500);
          });
        </script>
      `
    }
  ];

  TOOL_PAGES.forEach(t => {
    const canonical = `${SITE_URL}/${t.slug}`;
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: t.shortTitle,
      url: canonical,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
    });
    fs.writeFileSync(
      path.join(DOCS_DIR, t.slug),
      layout({ title: t.title, description: t.description, canonical, body: t.body, jsonLd })
    );
  });

  return TOOL_PAGES;
};
