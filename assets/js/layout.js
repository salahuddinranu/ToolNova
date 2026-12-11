/* ToolNova Smart Auto Layout (Header & Footer) */
(function() {
  const currentPath = window.location.pathname;

  // 1. Nayi Header ka HTML
  const newHeaderHTML = `
  <div class="site-header-wrapper">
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
            <button onclick="document.getElementById('global-search')?.focus(); window.scrollTo({top: 0, behavior: 'smooth'});" class="icon-btn" aria-label="Search tools">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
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
    </header>
  </div>`;

  // 2. Nayi Footer ka HTML
  const newFooterHTML = `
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
      <div style="border-top:1px solid var(--color-border); padding-top:2rem; margin-top:2rem; margin-bottom:2rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
        <div><h4 style="font-size:1.1rem; margin-bottom:0.25rem;">Subscribe to our Newsletter</h4><p style="font-size:0.9rem; color:var(--color-text-secondary);">Get updates on new tools and features.</p></div>
        <form style="display:flex; gap:0.5rem; flex:1; max-width:400px;" onsubmit="event.preventDefault(); alert('Subscribed successfully!'); this.reset();"><input type="email" placeholder="Enter your email" required style="flex:1; padding:0.75rem 1rem; border-radius:var(--radius-md); border:1px solid var(--color-border); background:var(--color-bg); color:var(--color-text);"><button type="submit" class="btn btn-primary">Subscribe</button></form>
      </div>
      <div class="footer-bottom"><span>© <span id="year"></span> ToolNova. All rights reserved.</span><span>Made with ❤️ for the web</span></div>
    </div>
  </footer>`;

  // 3. Auto-Replace Logic
  document.addEventListener('DOMContentLoaded', function() {
    // Purana Header dhoondein aur replace karein
    const oldHeader = document.querySelector('header');
    if (oldHeader) {
      oldHeader.outerHTML = newHeaderHTML;
    } else {
      // Agar header nahi hai, to body ke shuru mein dal dein
      document.body.insertAdjacentHTML('afterbegin', newHeaderHTML);
    }

    // Purana Footer dhoondein aur replace karein
    const oldFooter = document.querySelector('footer');
    if (oldFooter) {
      oldFooter.outerHTML = newFooterHTML;
    } else {
      // Agar footer nahi hai, to body ke aakhir mein dal dein
      document.body.insertAdjacentHTML('beforeend', newFooterHTML);
    }

    // Year Update
    const yearEl = document.getElementById('year');
    if(yearEl) yearEl.textContent = new Date().getFullYear();

    // Mobile Menu Logic
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', function () {
        const open = mobileMenu.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    // Auth Check (Login Status update in new header)
    if (window.supabase) {
      const client = window.supabase.createClient(
        "https://vstehjndnusosehzjmab.supabase.co", 
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZzdGVoam5kbnVzb3NlaHpqbWFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1MTQwMDksImV4cCI6MjExMTA5MDAwOX0.YN5KhlO1ORps2w8R3EHc-EY6V1bUTf1YFxqQYJmQXpA"
      );
      client.auth.getSession().then(({ data: { session } }) => {
        if (session) {
          const login = document.getElementById("nav-auth-link");
          const mobileLogin = document.getElementById("mobile-login-link");
          if (login) login.style.display = "none";
          if (mobileLogin) mobileLogin.style.display = "none";
          
          const nav = document.querySelector(".nav-links");
          if (nav && !document.getElementById("nav-dash")) {
            const li = document.createElement("li");
            li.innerHTML = `<a href="/dashboard.html" style="font-weight:bold; color:var(--color-primary);">Dashboard</a>`;
            nav.appendChild(li);
          }
        }
      });
    }
  });
})();
