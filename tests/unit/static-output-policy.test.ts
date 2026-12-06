import { describe, expect, it } from 'vitest';
import { mkdtemp, mkdir, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { assertOutputEntries, assertPassiveHtml, assertResourceFreeCss } from '../../scripts/static-output-policy';

it('allows regular output trees but rejects a real symlink without following it', async () => {
  const root = await mkdtemp(join(tmpdir(), 'output-policy-'));
  try {
    await mkdir(join(root, 'assets'));
    await writeFile(join(root, 'index.html'), '<p>Public fixture</p>');
    const regular = await readdir(root, { recursive: true, withFileTypes: true });
    expect(() => assertOutputEntries(regular)).not.toThrow();
    await symlink(join(root, 'index.html'), join(root, 'unreviewed-link.html'));
    const linked = await readdir(root, { recursive: true, withFileTypes: true });
    expect(() => assertOutputEntries(linked)).toThrow('non-regular');
  } finally { await rm(root, { recursive: true, force: true }); }
});

describe('generated HTML security/privacy drift checks', () => {
  it.each([
    '<button onclick="void 0">Probe</button>',
    '<input ONFOCUS = "void 0">',
    "<button onpointerenter='void 0'>Probe</button>",
    '<svg onload=alert(1)></svg>',
    '<form action="//unapproved.invalid/"></form>',
    '<button formaction="/search/?q=probe">Submit</button>',
    '<a href="/" ping="//unapproved.invalid/">Home</a>',
    '<iframe srcdoc="&lt;p&gt;probe&lt;/p&gt;"></iframe>',
    '<object data="//unapproved.invalid/"></object>',
    '<embed src="/cv/szymon-iwacz-cv-en.pdf">',
    '<base href="//unapproved.invalid/">',
    '<body background="//unapproved.invalid/pixel">',
    '<svg><a xlink:href="javascript:void(0)">Probe</a></svg>',
    '<style>body{color:red}</style>',
    '<p style="background:url(//unapproved.invalid/)">Probe</p>',
    '<meta http-equiv="refresh" content="0;url=//unapproved.invalid/">',
    '<button/onclick="alert(1)">Probe</button>',
    '<input/onfocus=alert(1)>',
    '<form/action="//unapproved.invalid/"></form>',
    '<button title="probe"onclick="alert(1)">Probe</button>',
    "<a href='javascript:alert(1)'>Probe</a>",
    '<a href=javascript:alert(1)>Probe</a>',
    '<a href ="javascript:alert(1)">Probe</a>',
    '<a HREF="javascript:alert(1)">Probe</a>',
    "<link rel='stylesheet' href='//unapproved.invalid/style.css'>",
    '<custom_element onclick="alert(1)">Probe</custom_element>',
  ])('rejects unreviewed active markup: %s', html => {
    expect(() => assertPassiveHtml(html)).toThrow();
  });
  it.each([
    `<button title=x" onclick=alert(1)>Probe</button>`,
    `<button title=x' onclick=alert(1)>Probe</button>`,
    `<form title=x" action=//unapproved.invalid/>Probe</form>`,
    `<form title=x' action=//unapproved.invalid/>Probe</form>`,
    `<img title=x" src=//unapproved.invalid/pixel>`,
    `<img title=x' src=//unapproved.invalid/pixel>`,
    `<button title="unfinished>`,
    `<button title='unfinished>`,
    '<button',
    '<p title="complete"',
    '<BUTTON title=x" onclick=alert(1)>Probe</BUTTON>',
    '<!-- unreviewed comment -->',
    '<!unreviewed declaration>',
    '<?unreviewed instruction>',
    '</p title="unreviewed">',
  ])('fails closed at every malformed markup boundary: %s', html => {
    // Valid surrounding markup must not let a searching tokenizer skip the gap.
    for (const surrounding of [false, true]) {
      expect(() => assertPassiveHtml(surrounding ? `<main><p>Before</p>${html}<p>After</p></main>` : html)).toThrow();
    }
  });
  it('consumes markup-like quoted text without treating it as another tag', () => {
    expect(() => assertPassiveHtml('<!DOCTYPE html><div data-text="<button onclick=probe> > and single quotes \'here\'">&lt;img&gt;</div>')).not.toThrow();
  });
  it('accepts actual module/form/metadata patterns and escaped code as public text', () => {
    const html = '<html lang="en"><meta name="robots" content="noindex, nofollow"><script type="module" src="/_astro/search.hash.js"></script><main><form hidden role="search"><input type="search" aria-describedby="help"/><button type="submit">Search</button></form><a href="/" download>Home</a><p>&lt;button onclick=&quot;void 0&quot;&gt;</p><div data-text="Learn onclick= safely > then continue" data-other="onfocus" data-flag>Text</div></main></html>';
    expect(() => assertPassiveHtml(html)).not.toThrow();
  });
});

describe('generated CSS resource boundary', () => {
  it.each([
    '@import "//unapproved.invalid/style.css";',
    '@IMPORT url(/unreviewed.css);',
    'body{background-image:url(//unapproved.invalid/pixel)}',
    'p{background:URL ("data:image/svg+xml,probe")}',
    '@font-face{font-family:probe;src:url(/unreviewed.woff2)}',
    'body{background:image-set("//unapproved.invalid/pixel" 1x)}',
    'body{background:-webkit-image-set("//unapproved.invalid/pixel" 1x)}',
    String.raw`@\69mport "//unapproved.invalid/style.css";`,
    String.raw`body{background:u\72l(//unapproved.invalid/pixel)}`,
  ])('rejects CSS resource loads: %s', css => {
    expect(() => assertResourceFreeCss(css)).toThrow();
  });
  it('accepts current token, media, system-font and comment patterns', () => {
    expect(() => assertResourceFreeCss('/* url(example) */ :root{--ink:#0f172a}html{font-family:system-ui;color:var(--ink)}@media(forced-colors:active){a{color:LinkText}}')).not.toThrow();
  });
});
