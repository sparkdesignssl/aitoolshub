// Shared navigation and footer for AIToolsHub
const NAV_HTML = `
<div class="ad-banner">ADVERTISEMENT — AIToolsHub is reader-supported. We may earn a commission on links.</div>
<nav>
  <a class="logo" href="../index.html">AI<span>Tools</span>Hub</a>
  <ul class="nav-links">
    <li><a href="../categories/writing.html">Writing</a></li>
    <li><a href="../categories/coding.html">Coding</a></li>
    <li><a href="../categories/image.html">Image AI</a></li>
    <li><a href="../comparisons/chatgpt-vs-claude.html">Compare</a></li>
    <li><a href="../guides/best-free-ai-tools.html">Guides</a></li>
    <li><a href="#newsletter" class="nav-cta">Newsletter</a></li>
  </ul>
</nav>`;

const FOOTER_HTML = `
<div class="ad-zone">📢 ADVERTISEMENT</div>
<div id="newsletter" style="background: linear-gradient(135deg, #1c1c28, #13131a); border-top: 1px solid #2a2a3a; padding: 3rem 5%; text-align: center;">
  <h2 style="font-family:'Syne',sans-serif;font-size:1.8rem;font-weight:800;margin-bottom:0.5rem;">Stay Ahead of the AI Curve 🚀</h2>
  <p style="color:#7a7a9a;margin-bottom:1.5rem;">Weekly roundups of the best new AI tools, honest reviews, and guides. No spam.</p>
  <div style="display:flex;max-width:420px;margin:0 auto;gap:0.6rem;">
    <input type="email" placeholder="your@email.com" style="flex:1;background:#0a0a0f;border:1px solid #2a2a3a;border-radius:8px;padding:0.75rem 1rem;color:#e8e8f0;font-family:'DM Sans',sans-serif;outline:none;" />
    <button style="background:#7b61ff;border:none;border-radius:8px;padding:0.75rem 1.3rem;color:#fff;font-family:'Syne',sans-serif;font-weight:700;cursor:pointer;">Subscribe</button>
  </div>
</div>
<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <a class="logo" href="../index.html">AI<span>Tools</span>Hub</a>
      <p>The internet's most trusted source for AI tool reviews, comparisons, and guides. Updated weekly.</p>
    </div>
    <div class="footer-col">
      <h4>Categories</h4>
      <ul>
        <li><a href="../categories/writing.html">Writing Tools</a></li>
        <li><a href="../categories/coding.html">Coding Tools</a></li>
        <li><a href="../categories/image.html">Image AI</a></li>
        <li><a href="../categories/video.html">Video AI</a></li>
        <li><a href="../categories/productivity.html">Productivity</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Guides</h4>
      <ul>
        <li><a href="../guides/best-free-ai-tools.html">Free AI Tools</a></li>
        <li><a href="../comparisons/chatgpt-vs-claude.html">ChatGPT vs Claude</a></li>
        <li><a href="../guides/ai-tools-for-students.html">For Students</a></li>
        <li><a href="../guides/ai-tools-for-business.html">For Business</a></li>
        <li><a href="../guides/make-money-ai-tools.html">Make Money with AI</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <ul>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Affiliate Disclaimer</a></li>
        <li><a href="#">Advertise</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 AIToolsHub. All rights reserved.</span>
    <span>Built for the AI era 🤖</span>
  </div>
</footer>`;

document.addEventListener('DOMContentLoaded', () => {
  const navEl = document.getElementById('nav-placeholder');
  const footerEl = document.getElementById('footer-placeholder');
  if (navEl) navEl.innerHTML = NAV_HTML;
  if (footerEl) footerEl.innerHTML = FOOTER_HTML;
});
