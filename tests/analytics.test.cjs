const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const root = path.join(__dirname, '..')
function source(file) { return fs.readFileSync(path.join(root, file), 'utf8') }
function load(file, dependencies = {}) {
  const { outputText } = ts.transpileModule(source(file), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX } })
  const module = { exports: {} }
  new Function('require', 'module', 'exports', outputText)(name => Object.hasOwn(dependencies, name) ? dependencies[name] : require(name), module, module.exports)
  return module.exports
}

test('consent is fail-closed, validates schema and expires', () => {
  const { parseConsent, CONSENT_TTL, revoked, DENIED } = load('src/lib/analytics/consent.ts')
  const now = 1700000000000
  const valid = { version: 3, savedAt: now, analytics: true, recordings: false, marketing: false }
  assert.deepEqual(parseConsent(JSON.stringify(valid), now), { analytics: true, recordings: false, marketing: false })
  for (const raw of [null, 'bad', '{}', JSON.stringify({...valid, version: 2}), JSON.stringify({...valid, analytics: 'true'}), JSON.stringify({...valid, savedAt: now + 1}), JSON.stringify({...valid, savedAt: now - CONSENT_TTL})]) assert.equal(parseConsent(raw, now), null)
  assert.equal(revoked({ analytics: true, recordings: false, marketing: false }, DENIED), true)
  assert.equal(revoked({ analytics: false, recordings: true, marketing: false }, DENIED), true)
  assert.equal(revoked({ analytics: false, recordings: false, marketing: true }, DENIED), true)
  assert.equal(parseConsent(JSON.stringify({...valid, marketing: undefined}), now), null)
  assert.equal(revoked(DENIED, { analytics: true, recordings: true, marketing: false }), false)
})

test('production tracking only runs on TODALS hosts and known public routes', () => {
  const { isPublicPath, trackingEnabled } = load('src/lib/analytics/config.ts')
  for (const route of ['/', '/work', '/work/example', '/about', '/contact', '/links', '/socials', '/shop', '/privacy']) assert.equal(isPublicPath(route), true, route)
  for (const route of ['/dashboard', '/dashboard/links', '/content', '/login', '/api/login', '/unknown', '/work/a/b']) assert.equal(isPublicPath(route), false, route)
  const old = process.env.NODE_ENV
  try {
    process.env.NODE_ENV = 'production'
    assert.equal(trackingEnabled('www.todals.com'), true)
    assert.equal(trackingEnabled('todals.com'), true)
    assert.equal(trackingEnabled('todals-preview.vercel.app'), false)
    assert.equal(trackingEnabled('localhost'), false)
    process.env.NODE_ENV = 'development'
    assert.equal(trackingEnabled('www.todals.com'), false)
  } finally { if (old === undefined) delete process.env.NODE_ENV; else process.env.NODE_ENV = old }
})

test('GA and Contentsquare are independently gated by the consent component', () => {
  const old = global.window
  global.window = { location: { hostname: 'www.todals.com' } }
  try {
    const ga = () => null, hj = () => null, pin = () => null, vercel = () => null, speed = () => null
    const jsx = (type, props) => ({ type, props })
    const Analytics = load('src/components/analytics/Analytics.tsx', {
      'react/jsx-runtime': { jsx, jsxs: jsx, Fragment: Symbol('Fragment') },
      '@vercel/analytics/next': { Analytics: vercel }, '@vercel/speed-insights/next': { SpeedInsights: speed },
      '@/lib/analytics/config': { gaId: 'G-TEST', contentsquareTagId: '790d7caeadd12', pinterestTagId: '2612474340152', enableVercel: true, isPublicPath: p => p === '/', trackingEnabled: h => h === 'www.todals.com' },
      './GoogleAnalytics': { __esModule: true, default: ga }, './Hotjar': { __esModule: true, default: hj }, './PinterestTag': { __esModule: true, default: pin },
    }).default
    function types(node) {
      if (!node || typeof node !== 'object') return []
      if (Array.isArray(node)) return node.flatMap(types)
      return [node.type, ...types(node.props?.children)]
    }
    function vendors(consent, pathname = '/') { return types(Analytics({ consent, pathname })).filter(t => typeof t === 'function') }
    assert.deepEqual(vendors({ analytics: false, recordings: false, marketing: false }), [])
    assert.deepEqual(vendors({ analytics: true, recordings: false, marketing: false }), [ga, vercel, speed])
    assert.deepEqual(vendors({ analytics: false, recordings: true, marketing: false }), [hj])
    assert.deepEqual(vendors({ analytics: false, recordings: false, marketing: true }), [pin])
    assert.deepEqual(vendors({ analytics: true, recordings: true, marketing: true }), [ga, vercel, speed, hj, pin])
    assert.deepEqual(vendors({ analytics: true, recordings: true, marketing: false }, '/login'), [])
    global.window.location.hostname = 'localhost'
    assert.deepEqual(vendors({ analytics: true, recordings: true, marketing: false }), [])
  } finally { if (old === undefined) delete global.window; else global.window = old }
})

test('existing root styles and public/private layouts are retained', () => {
  const layout = source('src/app/layout.tsx')
  for (const name of ['./globals.css', '../styles/public.css', '../styles/workspace.css']) assert.ok(layout.includes(name), name)
  assert.match(source('src/app/(public)/layout.tsx'), /<Navbar \/>[\s\S]*<Footer \/>[\s\S]*<PrivacyControls \/>/)
  assert.match(source('src/components/public/Footer.tsx'), /<a href="\/login"/)
  assert.match(source('src/components/dashboard/Sidebar.tsx'), /<a key=\{item.href\} href=\{item.href\}/)
  assert.match(source('src/app/(dashboard)/layout.tsx'), /requireSession\(\)/)
})

test('Contentsquare tag uses the configured hexadecimal ID, not a classic numeric Hotjar ID', () => {
  const old = process.env.NEXT_PUBLIC_CONTENTSQUARE_TAG_ID
  try {
    for (const [value, expected] of [['790d7caeadd12','790d7caeadd12'], ['1234567',''], ['https://example.com/x.js',''], ['','']]) {
      process.env.NEXT_PUBLIC_CONTENTSQUARE_TAG_ID = value
      assert.equal(load('src/lib/analytics/config.ts').contentsquareTagId, expected)
    }
  } finally { if (old === undefined) delete process.env.NEXT_PUBLIC_CONTENTSQUARE_TAG_ID; else process.env.NEXT_PUBLIC_CONTENTSQUARE_TAG_ID = old }
})

test('Pinterest validates its ID and queues one page event per public pathname, only with marketing consent', () => {
  const oldWindow = global.window, oldDocument = global.document
  const scripts = new Map(), events = []
  let marketing = false
  global.window = { location: { hostname: 'www.todals.com', pathname: '/' } }
  global.document = {
    getElementById: id => scripts.get(id), querySelector: () => null,
    createElement: () => ({}), head: { appendChild: script => scripts.set(script.id, script) },
  }
  try {
    const tag = load('src/components/analytics/PinterestTag.tsx', {
      react: { useEffect: fn => fn() },
      '@/lib/analytics/config': { pinterestTagId: '2612474340152', isPublicPath: p => ['/', '/shop'].includes(p), trackingEnabled: h => h === 'www.todals.com' },
      '@/lib/analytics/consent': { readConsent: () => ({ marketing }) },
      './TrackingBoundary': { markTrackingDocument: () => events.push('marked') },
    }).default
    tag({ pathname: '/' })
    assert.equal(scripts.size, 0)
    marketing = true
    tag({ pathname: '/' }); tag({ pathname: '/' })
    assert.equal(scripts.size, 1)
    assert.deepEqual(window.pintrk.queue, [['load', '2612474340152'], ['page']])
    assert.equal(scripts.get('todals-pinterest-script').src, 'https://s.pinimg.com/ct/core.js')
    window.location.pathname = '/shop'
    tag({ pathname: '/shop' })
    assert.equal(window.pintrk.queue.length, 3)
    window.location.pathname = '/login'
    tag({ pathname: '/login' })
    assert.equal(window.pintrk.queue.length, 3)
  } finally {
    if (oldWindow === undefined) delete global.window; else global.window = oldWindow
    if (oldDocument === undefined) delete global.document; else global.document = oldDocument
  }
  const old = process.env.NEXT_PUBLIC_PINTEREST_TAG_ID
  try {
    for (const [value, expected] of [['2612474340152', '2612474340152'], ['abc',''], ['','']]) {
      process.env.NEXT_PUBLIC_PINTEREST_TAG_ID = value
      assert.equal(load('src/lib/analytics/config.ts').pinterestTagId, expected)
    }
  } finally { if (old === undefined) delete process.env.NEXT_PUBLIC_PINTEREST_TAG_ID; else process.env.NEXT_PUBLIC_PINTEREST_TAG_ID = old }
})
