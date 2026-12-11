/* ToolNova Global Layout (Header & Footer) */
document.addEventListener('DOMContentLoaded', function() {
  
  const currentPath = window.location.pathname;
  
  // 1. Header HTML
  const headerHTML = `
  <header class="site-header">
    <div class="container">
      <nav class="nav" aria-label="Main navigation">
        <a href="/" class="logo" aria-label="ToolNova home">
          <span class="logo-mark">T</span>
          <span>ToolNova</span>
        </a>
        <ul class="nav-links">
          <li><a href="/" class="${currentPath === '/' ? 'active' : ''}">Home</a></li>
          <li><a href="/all-tools.html" class="${currentPath.includes('all-tools') ? 'active' : ''}">All Tools</a></li>
          <li><a href="/about.html" class="${currentPath.includes('about') ? 'active' : ''}">About</a></li>
          <li><a href="/contact.html" class="${currentPath.includes('contact') ? 'active' : ''}">Contact</a></li>
          <li><a href="/pro.html" class="${currentPath.includes('pro') ? 'active' : ''}" style="color:var(--color-primary); font-weight:bold;">⭐ Pro</a></li>
          <li id="nav-auth-link"><a href="/login.html" style="color:var(--color-primary);">Log In</a></li>
        </ul>
        <div class="nav-actions">
          <button id="theme-toggle" class="icon-btn" aria-label="Toggle dark mode">
            <span id="theme-icon">🌙</span>
          </button>
          <button id="mobile-menu-btn" class="icon-btn mobile-menu-btn" aria-label="Open menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>
      </nav>
      <div id="mobile-menu" class="mobile-menu">
        <a href="/">Home</a>
        <a href="/all-tools.html">All Tools</a>
        <a href="/about.html">About</a>
        <a href="/contact.html">Contact</a>
        <a href="/pro.html">⭐ Go Pro</a>
        <a href="/login.html" id="mobile-login-link" style="color:var(--color-primary);">Log In</a>
      </div>
    </div>
  </header>`;

  // 2. Footer HTML
  const footerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid" style="grid-template-columns: 2fr 1fr 1fr 1fr 1fr;">
        <div class="footer-col">
          <a href="/" class="logo" style="margin-bottom:1rem;"><span class="logo-mark">T</span><span>ToolNova</span></a>
          <p style="font-size:0.9rem; color:var(--color-text-secondary); line-height:1.6; margin-bottom:1rem;">Every tool you need. One powerful platform. Built for speed, privacy, and simplicity.</p>
        </div>
        <div class="footer-col">
          <h4>Popular</h4>
          <ul>
            <li><a href="/tools/pdf/merge-pdf.html">Merge PDF</a></li>
            <li><a href="/tools/image/image-compressor.html">Image Compressor</a></li>
            <li><a href="/tools/ai/ai-summarizer.html">AI Summarizer</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Categories</h4>
          <ul>
            <li><a href="/all-tools.html?category=pdf">PDF Tools</a></li>
            <li><a href="/all-tools.html?category=image">Image Tools</a></li>
            <li><a href="/all-tools.html?category=ai">AI Tools</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="/about.html">About Us</a></li>
            <li><a href="/contact.html">Contact</a></li>
            <li><a href="/pro.html">Go Pro</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="/privacy.html">Privacy</a></li>
            <li><a href="/terms.html">Terms</a></li>
            <li><a href="/contact.html">Help</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="year"></span> ToolNova. All rights reserved.</span>
        <span>Made with ❤️ for the web</span>
      </div>
    </div>
  </footer>`;

  // 3. Header ko inject karein (agar page par pehle se header nahi hai)
  const headerPlaceholder = document.getElementById('global-header');
  if (headerPlaceholder) {
    headerPlaceholder.outerHTML = headerHTML;
  }

  // 4. Footer ko inject karein
  const footerPlaceholder = document.getElementById('global-footer');
  if (footerPlaceholder) {
    footerPlaceholder.outerHTML = footerHTML;
  }

  // 5. Footer mein year update karein
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // 6. Mobile Menu Logic (Jo nayi header ke sath kaam karega)
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      const open = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
});
