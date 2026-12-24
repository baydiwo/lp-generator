const fs = require('fs');
const path = require('path');
const { execSync, spawn } = require('child_process');

const PAGES_DIR = path.join(__dirname, '../src/pages');
const ROOT_INDEX_HTML = path.join(__dirname, '../index.html');
const ROOT_INPUT_CSS = path.join(__dirname, '../input.css');
const TEMPLATE_PAGE = 'sample-landing-page';

// Helper to get all page directories
function getAvailablePages() {
  if (!fs.existsSync(PAGES_DIR)) return [];
  return fs
    .readdirSync(PAGES_DIR, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name);
}

// Helper to extract <title> from an HTML file
function extractHtmlTitle(htmlPath) {
  try {
    const html = fs.readFileSync(htmlPath, 'utf-8');
    const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (!match) return '';
    return match[1]
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  } catch (_) {
    return '';
  }
}

// Scan src/pages for all index.html (and standalone .html) pages
function scanPagesManifest() {
  if (!fs.existsSync(PAGES_DIR)) return [];
  const entries = fs.readdirSync(PAGES_DIR, { withFileTypes: true });
  const pages = [];

  entries.forEach((entry) => {
    if (entry.name.startsWith('.')) return;

    if (entry.isDirectory()) {
      const indexFile = path.join(PAGES_DIR, entry.name, 'index.html');
      if (fs.existsSync(indexFile)) {
        const stat = fs.statSync(indexFile);
        pages.push({
          slug: entry.name,
          title: extractHtmlTitle(indexFile),
          href: `./src/pages/${encodeURIComponent(entry.name)}/index.html`,
          path: `src/pages/${entry.name}/index.html`,
          updatedAt: stat.mtime.toISOString(),
        });
        return;
      }

      // Fallback: check custom .html files inside subfolder
      const subEntries = fs.readdirSync(path.join(PAGES_DIR, entry.name), { withFileTypes: true });
      subEntries.forEach((sub) => {
        if (sub.isFile() && /\.html?$/i.test(sub.name) && !sub.name.startsWith('.')) {
          const filePath = path.join(PAGES_DIR, entry.name, sub.name);
          const stat = fs.statSync(filePath);
          pages.push({
            slug: `${entry.name}/${sub.name.replace(/\.html?$/i, '')}`,
            title: extractHtmlTitle(filePath),
            href: `./src/pages/${encodeURIComponent(entry.name)}/${encodeURIComponent(sub.name)}`,
            path: `src/pages/${entry.name}/${sub.name}`,
            updatedAt: stat.mtime.toISOString(),
          });
        }
      });
    } else if (entry.isFile() && /\.html?$/i.test(entry.name)) {
      const filePath = path.join(PAGES_DIR, entry.name);
      const stat = fs.statSync(filePath);
      pages.push({
        slug: entry.name.replace(/\.html?$/i, ''),
        title: extractHtmlTitle(filePath),
        href: `./src/pages/${encodeURIComponent(entry.name)}`,
        path: `src/pages/${entry.name}`,
        updatedAt: stat.mtime.toISOString(),
      });
    }
  });

  return pages.sort((a, b) => {
    const aIsSample = a.slug === TEMPLATE_PAGE;
    const bIsSample = b.slug === TEMPLATE_PAGE;
    if (aIsSample !== bIsSample) return aIsSample ? 1 : -1;
    return a.slug.localeCompare(b.slug, undefined, { sensitivity: 'base' });
  });
}

// Keep static fallback manifest in root index.html in sync with src/pages/
function syncRootDashboard() {
  if (!fs.existsSync(ROOT_INDEX_HTML)) return;
  const html = fs.readFileSync(ROOT_INDEX_HTML, 'utf-8');
  const fallbackRegex = /(<script\s+id=["']pages-fallback["'][^>]*>)[\s\S]*?(<\/script>)/i;
  if (!fallbackRegex.test(html)) return;

  const manifest = scanPagesManifest();
  const serialized = JSON.stringify(manifest, null, 2).replace(/<\/script>/gi, '<\\/script>');
  const updatedHtml = html.replace(fallbackRegex, (_, open, close) => `${open}\n${serialized}\n  ${close}`);

  if (updatedHtml !== html) {
    fs.writeFileSync(ROOT_INDEX_HTML, updatedHtml, 'utf-8');
  }
  console.log(`🔎 [dashboard] Quick links synced (${manifest.length} halaman ditemukan di src/pages/).`);
}

// Helper to resolve input CSS file for a page
function resolveInputCss(pageName) {
  const pageDir = path.join(PAGES_DIR, pageName);
  const localStyle = path.join(pageDir, 'style.css');
  const localInput = path.join(pageDir, 'input.css');

  if (fs.existsSync(localStyle)) return localStyle;
  if (fs.existsSync(localInput)) return localInput;
  if (fs.existsSync(ROOT_INPUT_CSS)) return ROOT_INPUT_CSS;

  // Fallback: create default minimal style.css
  const defaultCss = '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n';
  fs.writeFileSync(localStyle, defaultCss, 'utf-8');
  return localStyle;
}

// Helper to resolve optional per-page tailwind.config.js
function resolveTailwindConfig(pageName) {
  const localConfig = path.join(PAGES_DIR, pageName, 'tailwind.config.js');
  if (fs.existsSync(localConfig)) return localConfig;
  return null;
}

/**
 * Inlines compiled output.css directly into index.html inside <style id="compiled-tailwind">...</style>
 * so users can directly copy-paste index.html into Scalev Custom HTML Page.
 */
function inlineCssIntoHtml(pageName) {
  const pageDir = path.join(PAGES_DIR, pageName);
  const outputCssPath = path.join(pageDir, 'output.css');
  const htmlPath = path.join(pageDir, 'index.html');

  if (!fs.existsSync(outputCssPath) || !fs.existsSync(htmlPath)) return;

  const cssContent = fs.readFileSync(outputCssPath, 'utf-8').trim();
  let htmlContent = fs.readFileSync(htmlPath, 'utf-8');

  const styleBlock = `<style id="compiled-tailwind">\n${cssContent}\n  </style>`;

  const styleIdRegex = /<style\s+id=["']compiled-tailwind["'][^>]*>[\s\S]*?<\/style>/i;
  const linkOutputRegex = /<link\s+[^>]*href=["']\.\/output\.css["'][^>]*\/?>/i;

  if (styleIdRegex.test(htmlContent)) {
    // Remove any leftover <link href="./output.css"> if both exist
    htmlContent = htmlContent.replace(linkOutputRegex, '');
    htmlContent = htmlContent.replace(styleIdRegex, () => styleBlock);
  } else if (linkOutputRegex.test(htmlContent)) {
    htmlContent = htmlContent.replace(linkOutputRegex, () => styleBlock);
  } else if (/<\/head>/i.test(htmlContent)) {
    htmlContent = htmlContent.replace(/<\/head>/i, () => `  ${styleBlock}\n</head>`);
  }

  fs.writeFileSync(htmlPath, htmlContent, 'utf-8');
  console.log(`✨ [${pageName}] output.css berhasil digabungkan ke dalam <style id="compiled-tailwind"> di index.html!`);
}

function buildPage(pageName) {
  const inputCss = resolveInputCss(pageName);
  const outputCss = path.join(PAGES_DIR, pageName, 'output.css');
  const contentGlob = path.join(PAGES_DIR, pageName, '**/*.html');
  const localConfig = resolveTailwindConfig(pageName);
  const configFlag = localConfig ? ` --config "${localConfig}"` : '';

  console.log(`📦 [${pageName}] Building output.css...`);
  if (localConfig) {
    console.log(`🎨 [${pageName}] Using custom tailwind.config.js`);
  }
  execSync(
    `npx tailwindcss -i "${inputCss}" -o "${outputCss}" --content "${contentGlob}"${configFlag} --minify`,
    { stdio: 'inherit', cwd: path.join(__dirname, '..') }
  );
  inlineCssIntoHtml(pageName);
}

const action = process.argv[2] || 'build';
const targetPage = process.argv[3];
const availablePages = getAvailablePages();

// Action: scan src/pages and update root index.html fallback manifest
if (action === 'scan') {
  syncRootDashboard();
  process.exit(0);
}

// Action: create a new landing page folder from template
if (action === 'create') {
  if (!targetPage) {
    console.error('❌ Error: Nama halaman baru wajib diisi (format kebab-case).');
    console.log('Contoh: npm run create produk-baru-promo');
    process.exit(1);
  }
  const newPageDir = path.join(PAGES_DIR, targetPage);
  if (fs.existsSync(newPageDir)) {
    console.error(`❌ Error: Folder halaman "${targetPage}" sudah ada di src/pages/${targetPage}`);
    process.exit(1);
  }
  const sourceTemplateDir = path.join(PAGES_DIR, TEMPLATE_PAGE);
  fs.mkdirSync(newPageDir, { recursive: true });

  if (fs.existsSync(sourceTemplateDir)) {
    ['index.html', 'style.css', 'tailwind.config.js'].forEach((file) => {
      const srcFile = path.join(sourceTemplateDir, file);
      if (fs.existsSync(srcFile)) {
        fs.copyFileSync(srcFile, path.join(newPageDir, file));
      }
    });
    console.log(`✅ Halaman "${targetPage}" berhasil dibuat dari template "${TEMPLATE_PAGE}"!`);
  } else {
    resolveInputCss(targetPage);
    fs.writeFileSync(
      path.join(newPageDir, 'index.html'),
      '<!doctype html>\n<html lang="id">\n<head>\n  <meta charset="utf-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n  <title>New Landing Page</title>\n  <style id="compiled-tailwind"></style>\n</head>\n<body>\n  <h1>Hello Landing Page</h1>\n</body>\n</html>\n',
      'utf-8'
    );
    console.log(`✅ Halaman "${targetPage}" berhasil dibuat!`);
  }

  // Ensure per-page tailwind.config.js exists for easy theme customization
  const pageConfigPath = path.join(newPageDir, 'tailwind.config.js');
  if (!fs.existsSync(pageConfigPath)) {
    const defaultPageConfig = `/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('../../../tailwind.config.js')],
  content: ['./**/*.html'],
  theme: {
    extend: {
      // Override atau tambah theme khusus halaman ini di sini
    },
  },
};
`;
    fs.writeFileSync(pageConfigPath, defaultPageConfig, 'utf-8');
  }

  // Build initial output.css and inline into index.html
  buildPage(targetPage);
  syncRootDashboard();
  console.log(`🎉 Siap diedit & copy-paste di: src/pages/${targetPage}/index.html`);
  process.exit(0);
}

if (action === 'build-all' || (action === 'build' && !targetPage)) {
  console.log(`🚀 Building CSS for all pages (${availablePages.length} found)...`);
  availablePages.forEach((page) => {
    try {
      buildPage(page);
      console.log(`✅ [${page}] Done!\n`);
    } catch (err) {
      console.error(`❌ [${page}] Build failed:`, err.message);
    }
  });
  syncRootDashboard();
  console.log(`🎉 All pages built & inlined successfully!`);
  process.exit(0);
}

if (!targetPage) {
  console.error(`❌ Error: Page name required for "${action}".`);
  console.log(`\nAvailable pages:\n${availablePages.map((p) => ` - ${p}`).join('\n')}`);
  console.log(`\nUsage examples:`);
  console.log(`  npm run build ${availablePages[0] || 'sample-landing-page'}`);
  console.log(`  npm run watch ${availablePages[0] || 'sample-landing-page'}`);
  console.log(`  npm run build:all`);
  process.exit(1);
}

if (!availablePages.includes(targetPage)) {
  console.error(`❌ Error: Page "${targetPage}" not found in src/pages/`);
  console.log(`\nAvailable pages:\n${availablePages.map((p) => ` - ${p}`).join('\n')}`);
  process.exit(1);
}

const inputCss = resolveInputCss(targetPage);
const outputCss = path.join(PAGES_DIR, targetPage, 'output.css');
const contentGlob = path.join(PAGES_DIR, targetPage, '**/*.html');
const localConfig = resolveTailwindConfig(targetPage);

if (action === 'watch') {
  console.log(`👀 Watching page "${targetPage}" for changes...`);
  console.log(`Input:   ${inputCss}`);
  console.log(`Output:  ${outputCss} (auto-inlined to index.html)`);
  if (localConfig) {
    console.log(`Config:  ${localConfig}`);
  }
  console.log('');

  // Initial build + inline before starting watcher
  try {
    buildPage(targetPage);
  } catch (e) {
    console.warn('Initial build warning:', e.message);
  }

  const tailwindArgs = [
    'tailwindcss',
    '-i',
    inputCss,
    '-o',
    outputCss,
    '--content',
    contentGlob,
    '--minify',
    '--watch',
  ];
  if (localConfig) {
    tailwindArgs.push('--config', localConfig);
  }

  const child = spawn('npx', tailwindArgs, {
    stdio: 'inherit',
    cwd: path.join(__dirname, '..'),
  });

  let debounceTimer = null;
  fs.watchFile(outputCss, { interval: 500 }, (curr, prev) => {
    if (curr.mtimeMs !== prev.mtimeMs) {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        try {
          inlineCssIntoHtml(targetPage);
        } catch (err) {
          console.error(`❌ Failed to inline CSS:`, err.message);
        }
      }, 150);
    }
  });

  child.on('close', (code) => {
    fs.unwatchFile(outputCss);
    process.exit(code);
  });
} else {
  buildPage(targetPage);
  syncRootDashboard();
}
