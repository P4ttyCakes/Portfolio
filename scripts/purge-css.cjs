/**
 * Runs after `react-scripts build`. Strips CSS rules nobody uses (mostly the
 * parts of Bootstrap this site never touches) from the built stylesheet.
 *
 * A class is kept if its name appears anywhere in src/ or public/index.html.
 * Classes that react-bootstrap builds at runtime (col-md-5, navbar-expand-lg,
 * ...) never appear as text, so they are kept by the patterns in `safelist`.
 * If a Bootstrap class you add ever looks unstyled in production only, add it
 * there.
 */
const fs = require('fs');
const path = require('path');
const { PurgeCSS } = require('purgecss');

const root = path.join(__dirname, '..');
const cssDir = path.join(root, 'build', 'static', 'css');

(async () => {
  if (!fs.existsSync(cssDir)) {
    console.log('purge-css: no build/static/css, skipping');
    return;
  }
  const results = await new PurgeCSS().purge({
    content: [path.join(root, 'src/**/*.js'), path.join(root, 'public/index.html')],
    css: [path.join(cssDir, '*.css')],
    safelist: {
      standard: ['html', 'body', 'show', 'collapse', 'collapsing', 'fade', 'active', 'disabled'],
      greedy: [/^container/, /^row/, /^col/, /^g[xy]?-/, /^navbar/, /^nav-/, /^btn/],
    },
  });
  for (const { file, css } of results) {
    const before = fs.statSync(file).size;
    fs.writeFileSync(file, css);
    const kb = (n) => `${(n / 1024).toFixed(1)} kB`;
    console.log(`purge-css: ${path.basename(file)} ${kb(before)} -> ${kb(Buffer.byteLength(css))}`);
  }
})().catch((err) => {
  // Never fail the deploy over an optimisation step; the unpurged CSS still works.
  console.error('purge-css failed, keeping original CSS:', err.message);
});
