/* ==========================================
   ToolNova Main Application Logic
   ========================================== */

(function () {
  "use strict";

  // 1. Core App Logic (Menu, Search, Active Links)
  window.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener('click', function () {
        const open = mobileMenu.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    const searchInput = document.getElementById('global-search');
    const searchBox = document.getElementById('global-search-form');
    if (searchBox && searchInput) {
      searchBox.addEventListener('submit', function (e) {
        e.preventDefault();
        const q = searchInput.value.trim();
        if (q) {
          window.location.href = '/all-tools.html?q=' + encodeURIComponent(q);
        } else {
          window.location.href = '/all-tools.html';
        }
      });
    }
  });

  // 2. Universal Tool Page Layout (Transitions, Breadcrumbs & Related Tools)
  window.addEventListener('DOMContentLoaded', function () {
    const path = window.location.pathname;
    if (path.includes('/tools/')) {
      const parts = path.split('/');
      const toolId = parts[parts.length - 1].replace('.html', '');
      const categoryId = parts[parts.length - 2];

      if (window.ToolNova) {
        const tool = window.ToolNova.getToolById(toolId);
        const category = window.ToolNova.getCategoryById(categoryId);
        
        if (tool && category) {
          const main = document.querySelector('main');
          
          // Breadcrumb
          if (main) {
            const breadcrumb = document.createElement('nav');
            breadcrumb.style.cssText = 'font-size:0.85rem; color:var(--color-text-muted); margin-bottom:1.5rem; display:flex; gap:0.5rem; align-items:center;';
            breadcrumb.innerHTML = `
              <a href="/" style="color:inherit;">Home</a> <span>›</span>
              <a href="/all-tools.html?category=${categoryId}" style="color:inherit;">${category.name}</a> <span>›</span>
              <span style="color:var(--color-primary); font-weight:600;">${tool.name}</span>
            `;
            main.insertBefore(breadcrumb, main.firstChild);
          }

          // Related Tools
          const relatedTools = window.ToolNova.getToolsByCategory(categoryId).filter(t => t.id !== toolId && t.status === 'ready').slice(0, 4);
          if (relatedTools.length > 0) {
            const relatedSection = document.createElement('div');
            relatedSection.style.cssText = 'margin-top: 4rem; padding-top: 2rem; border-top: 1px solid var(--color-border);';
            relatedSection.innerHTML = `<h2 style="font-size:1.5rem; margin-bottom:1.5rem;">Related Tools</h2>`;
            
            const grid = document.createElement('div');
            grid.className = 'tool-grid';
            grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(200px, 1fr))';
            
            relatedTools.forEach(t => {
              const card = document.createElement('a');
              card.className = 'tool-card';
              card.href = '/tools/' + t.category + '/' + t.id + '.html';
              card.innerHTML = `
                <div class="tool-icon">${t.icon}</div>
                <h3>${t.name}</h3>
                <p>${t.description}</p>
              `;
              grid.appendChild(card);
            });
            
            relatedSection.appendChild(grid);
            document.querySelector('main').appendChild(relatedSection);
          }
        }
      }
    }
  });

  // 3. Live Search Dropdown
  document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('global-search');
    const searchBox = document.getElementById('global-search-form');
    if (!searchInput || !searchBox) return;

    const dropdown = document.createElement('div');
    dropdown.style.cssText = 'position:absolute; top:100%; left:0; right:0; background:var(--color-card); border:1px solid var(--color-border); border-radius:var(--radius-md); box-shadow:var(--shadow-lg); margin-top:0.5rem; max-height:300px; overflow-y:auto; z-index:100; display:none;';
    searchBox.style.position = 'relative';
    searchBox.appendChild(dropdown);

    searchInput.addEventListener('input', function() {
      const query = this.value.toLowerCase().trim();
      if (!query || !window.ToolNova) {
        dropdown.style.display = 'none';
        return;
      }

      const results = window.ToolNova.TOOLS.filter(t => 
        t.name.toLowerCase().includes(query) || 
        t.tags.some(tag => tag.toLowerCase().includes(query))
      ).slice(0, 5);

      if (results.length === 0) {
        dropdown.innerHTML = '<div style="padding:1rem; color:var(--color-text-muted); text-align:center;">No tools found</div>';
      } else {
        dropdown.innerHTML = results.map(t => `
          <a href="/tools/${t.category}/${t.id}.html" style="display:flex; align-items:center; gap:1rem; padding:0.8rem 1rem; border-bottom:1px solid var(--color-border); color:var(--color-text); text-decoration:none;">
            <span style="font-size:1.2rem;">${t.icon}</span>
            <div>
              <div style="font-weight:600; font-size:0.95rem;">${t.name}</div>
              <div style="font-size:0.8rem; color:var(--color-text-muted);">${t.category.toUpperCase()}</div>
            </div>
          </a>
        `).join('');
      }
      dropdown.style.display = 'block';
    });

    document.addEventListener('click', function(e) {
      if (!searchBox.contains(e.target)) dropdown.style.display = 'none';
    });
  });

  // 4. Track Recent Tools
  document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    if (path.includes('/tools/')) {
      const parts = path.split('/');
      const toolId = parts[parts.length - 1].replace('.html', '');
      if (toolId) {
        let recent = JSON.parse(localStorage.getItem('toolnova_recent') || '[]');
        recent = recent.filter(id => id !== toolId);
        recent.unshift(toolId);
        recent = recent.slice(0, 4);
        localStorage.setItem('toolnova_recent', JSON.stringify(recent));
      }
    }
  });

  // 5. Dynamic SEO & AdSense for Tool Pages
  document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    if (path.includes('/tools/') && window.ToolNova) {
      const parts = path.split('/');
      const toolId = parts[parts.length - 1].replace('.html', '');
      const categoryId = parts[parts.length - 2];
      const tool = window.ToolNova.getToolById(toolId);

      if (tool) {
        document.title = `${tool.name} — Free Online Tool | ToolNova`;
        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
          metaDesc = document.createElement('meta');
          metaDesc.name = "description";
          document.head.appendChild(metaDesc);
        }
        metaDesc.content = `${tool.description} Free, fast, and 100% private.`;

        const main = document.querySelector('main');
        if (main && !document.getElementById('auto-ad-slot')) {
          const adContainer = document.createElement('div');
          adContainer.id = 'auto-ad-slot';
          adContainer.style.cssText = 'margin: 3rem auto; max-width: 800px; min-height: 100px; background: var(--color-bg-tertiary); border: 1px dashed var(--color-border); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; color: var(--color-text-muted); font-size: 0.8rem;';
            // 5. Dynamic SEO & AdSense for Tool Pages
  document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    if (path.includes('/tools/') && window.ToolNova) {
      const parts = path.split('/');
      const toolId = parts[parts.length - 1].replace('.html', '');
      const categoryId = parts[parts.length - 2];
      const tool = window.ToolNova.getToolById(toolId);

      if (tool) {
        document.title = `${tool.name} — Free Online Tool | ToolNova`;
        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
          metaDesc = document.createElement('meta');
          metaDesc.name = "description";
          document.head.appendChild(metaDesc);
        }
        metaDesc.content = `${tool.description} Free, fast, and 100% private.`;

        const main = document.querySelector('main');
        if (main && !document.getElementById('auto-ad-slot')) {
          const adContainer = document.createElement('div');
          adContainer.id = 'auto-ad-slot';
          // Smart Ad Container: Initially hidden, no text
          adContainer.style.cssText = 'display:none; margin: 3rem auto; max-width: 800px; min-height: 100px;';
          
          // Yahan future mein AdSense ka code aayega
          // <ins class="adsbygoogle" ...></ins>
          
          main.appendChild(adContainer);
        }
      }
    }
  });
          main.appendChild(adContainer);
        }
      }
    }
  });
  // 5.5 Privacy Badge for Tool Pages
  document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    if (path.includes('/tools/') && window.ToolNova) {
      const parts = path.split('/');
      const toolId = parts[parts.length - 1].replace('.html', '');
      const tool = window.ToolNova.getToolById(toolId);
      
      if (tool && tool.type) {
        const main = document.querySelector('main');
        if (main) {
          const badge = document.createElement('div');
          badge.style.cssText = 'display:inline-flex; align-items:center; gap:0.5rem; padding:0.4rem 0.8rem; border-radius:999px; font-size:0.8rem; font-weight:600; margin-bottom:1rem;';
          
          if (tool.type === 'client') {
            badge.style.background = '#d1fae5';
            badge.style.color = '#065f46';
            badge.innerHTML = '🔒 <strong>Processed Locally:</strong> Your files never leave your device.';
          } else if (tool.type === 'ai' || tool.type === 'server') {
            badge.style.background = '#e0f2fe';
            badge.style.color = '#0369a1';
            badge.innerHTML = '🔐 <strong>Secure Server:</strong> Data is sent to our secure backend for processing and is not stored.';
          }
          
          main.insertBefore(badge, main.firstChild);
        }
      }
    }
  });
  // 6. Auto Tool Instructions & FAQ
  document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    if (path.includes('/tools/')) {
      const main = document.querySelector('main');
      const parts = path.split('/');
      const toolId = parts[parts.length - 1].replace('.html', '');
      if (main && window.ToolNova) {
        const tool = window.ToolNova.getToolById(toolId);
        if (tool) {
          const infoSection = document.createElement('div');
          infoSection.style.cssText = 'margin-top: 4rem; padding-top: 2rem; border-top: 1px solid var(--color-border); max-width: 800px; margin-left: auto; margin-right: auto;';
          infoSection.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;" class="tool-info-grid">
              <div style="background: var(--color-bg-secondary); padding: 1.5rem; border-radius: var(--radius-lg);">
                <h3 style="font-size: 1.2rem; margin-bottom: 1rem;">How to Use ${tool.name}</h3>
                <ol style="margin-left: 1.2rem; color: var(--color-text-secondary); font-size: 0.95rem; line-height: 1.8;">
                  <li>Upload your file or enter text. <strong>(Free limit: Max 10MB per file)</strong></li>
                  <li>Configure settings if available.</li>
                  <li>Click the process button.</li>
                  <li>Preview and Download.</li>
                </ol>
              </div>
              <div style="background: var(--color-bg-secondary); padding: 1.5rem; border-radius: var(--radius-lg);">
                <h3 style="font-size: 1.2rem; margin-bottom: 1rem;">Why Use Our ${tool.name}?</h3>
                <ul style="margin-left: 1.2rem; color: var(--color-text-secondary); font-size: 0.95rem; line-height: 1.8; list-style-type: disc;">
                  <li><strong>100% Free:</strong> No hidden charges.</li>
                  <li><strong>Privacy First:</strong> Local browser processing.</li>
                  <li><strong>Fast & Easy:</strong> No signup required.</li>
                </ul>
              </div>
            </div>
          `;
          main.appendChild(infoSection);
        }
      }
    }
  });

  // 7. Toast Notification System
  window.showToast = function(message, type = 'success') {
    const existingToast = document.getElementById('toolnova-toast');
    if(existingToast) existingToast.remove();
    const toast = document.createElement('div');
    toast.id = 'toolnova-toast';
    let bgColor = 'var(--color-success)';
    let icon = '✅';
    if(type === 'error') { bgColor = 'var(--color-error)'; icon = '❌'; }
    
    toast.style.cssText = `position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%) translateY(100px); background: ${bgColor}; color: white; padding: 12px 24px; border-radius: 50px; font-weight: 600; font-size: 0.95rem; box-shadow: var(--shadow-lg); z-index: 9999; display: flex; align-items: center; gap: 8px; transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55); pointer-events: none;`;
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.transform = 'translateX(-50%) translateY(0)'; }, 10);
    setTimeout(() => { toast.style.transform = 'translateX(-50%) translateY(100px)'; setTimeout(() => toast.remove(), 300); }, 3000);
  };

  // 8. Cookie Consent (FIXED - Sirf ek dafa chalega)
  document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('cookie_consent') === 'true') return;
    if (document.getElementById('cookie-banner')) return;

    const banner = document.createElement('div');
    banner.id = 'cookie-banner';
    banner.style.cssText = 'position: fixed; bottom: 0; left: 0; right: 0; background: var(--color-card); border-top: 1px solid var(--color-border); padding: 1rem 1.5rem; display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; z-index: 10000; box-shadow: 0 -4px 10px rgba(0,0,0,0.1);';
    banner.innerHTML = `
      <div style="font-size: 0.9rem; color: var(--color-text-secondary); flex: 1; min-width: 250px;">
        🍪 We use cookies to improve your experience. <a href="/cookies.html" style="color: var(--color-primary); text-decoration: underline;">Learn more</a>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <button onclick="acceptCookies()" class="btn btn-primary" style="padding: 0.5rem 1.5rem; font-size: 0.9rem;">Accept</button>
      </div>
    `;
    document.body.appendChild(banner);
  });

  window.acceptCookies = function() {
    localStorage.setItem('cookie_consent', 'true');
    const banner = document.getElementById('cookie-banner');
    if (banner) banner.remove();
  };

  // 9. Floating Help Button
  document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('help-btn')) return;
    const helpBtn = document.createElement('button');
    helpBtn.id = 'help-btn';
    helpBtn.innerHTML = '❓';
    helpBtn.style.cssText = 'position:fixed; bottom:24px; right:24px; width:56px; height:56px; border-radius:50%; background:var(--color-primary); color:white; font-size:1.5rem; border:none; box-shadow:var(--shadow-lg); cursor:pointer; z-index:999; display:flex; align-items:center; justify-content:center; transition:transform 0.2s, box-shadow 0.2s;';
    helpBtn.onmouseover = () => { helpBtn.style.transform = 'scale(1.1)'; };
    helpBtn.onmouseout = () => { helpBtn.style.transform = 'scale(1)'; };
    helpBtn.onclick = () => {
      alert("How to use ToolNova:\n\n1. Browse tools by category or search.\n2. Upload or paste your file.\n3. Click 'Process'.\n4. Files process in your browser (100% safe).");
    };
    document.body.appendChild(helpBtn);
  });

  // 10. Format Size Helper
  window.formatSize = function(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // 11. Auto-scroll to Tools Section
  document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if(category && window.location.pathname.includes('all-tools')) {
      const grid = document.getElementById('tools-grid');
      if(grid) setTimeout(() => grid.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
    }
  });

})();
/* ==========================================
   Auto Layout Loader (Injects Header/Footer)
   ========================================== */
(function() {
  const script = document.createElement('script');
  script.src = '/assets/js/layout.js';
  document.head.appendChild(script);
})();
/* ==========================================
   Global File Validation (Size & Type)
   ========================================== */
document.addEventListener('DOMContentLoaded', function() {
  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
  
  // Har file input ko monitor karein
  document.querySelectorAll('input[type="file"]').forEach(function(input) {
    input.addEventListener('change', function(e) {
      const files = e.target.files;
      if (!files || files.length === 0) return;

      // Check 1: File Size (10MB limit for Free users)
      for (let i = 0; i < files.length; i++) {
        if (files[i].size > MAX_FILE_SIZE) {
          e.target.value = ''; // Input clear karein
          if (window.showToast) {
            window.showToast(`File is too large (${window.formatSize(files[i].size)}). Max limit is 10MB.`, 'error');
          } else {
            alert(`File is too large. Max limit is 10MB.`);
          }
          return;
        }
      }
    });
  });
});
