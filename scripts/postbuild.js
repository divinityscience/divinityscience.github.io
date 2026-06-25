// Post-build: inject scroll-to-top script directly into HTML
const fs = require('fs');
const path = require('path');

const INJECT_SCRIPT = `<script>if("scrollRestoration"in history)history.scrollRestoration="manual";window.scrollTo(0,0);</script>`;

function processFile(filePath) {
  let html = fs.readFileSync(filePath, 'utf8');
  // Inject immediately after <head> so it runs before anything else
  html = html.replace('<head>', '<head>' + INJECT_SCRIPT);
  fs.writeFileSync(filePath, html);
  console.log('Injected scroll-top script into', path.basename(filePath));
}

// Process all HTML files in out/
const outDir = path.join(__dirname, '..', 'out');
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) processFile(full);
  }
}

walk(outDir);
