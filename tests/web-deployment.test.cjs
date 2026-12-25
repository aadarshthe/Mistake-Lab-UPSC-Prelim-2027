const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
test('repository-subpath PDF imports and worker URLs', () => {
  const base = 'https://example.github.io/Mistake-Lab-UPSC-Prelim-2027/';
  for (const f of fs.readdirSync(path.join(root, 'js'))) {
    const s = read('js/' + f);
    assert(!s.includes('/assets/vendor/'), f);
    if (s.includes('vendor/pdf.min.js')) {
      assert(s.includes("new URL('vendor/pdf.min.js',document.baseURI).href"), f);
      assert(s.includes("new URL('vendor/pdf.worker.min.js',document.baseURI).href"), f);
    }
  }
  for (const file of ['vendor/pdf.min.js', 'vendor/pdf.worker.min.js', 'vendor/supabase.js']) {
    assert(fs.existsSync(path.join(root, file)));
    assert(new URL(file, base).pathname.startsWith('/Mistake-Lab-UPSC-Prelim-2027/vendor/'));
  }
});
test('browser shell keeps desktop and mobile layouts and excludes native bridge', () => {
  const html=read('index.html');
  for (const id of ['ml33Landing', 'ml33LoginView', 'cloudGuest', 'm-local', 'nav', 'dashboard', 'exam']) {
    assert.equal((html.match(new RegExp('id="' + id + '"','g'))||[]).length,1,id);
  }
  assert(html.includes('web-desktop-landing') && html.includes('web-mobile-landing'));
  assert(!html.includes('android-downloads.js') && !html.includes('43-native-workspace.js'));
  assert(read('css/mobile-web.css').startsWith('@media(max-width:800px)'));
  assert(read('js/42-mobile.js').includes("matchMedia('(max-width:800px)')"));
});
