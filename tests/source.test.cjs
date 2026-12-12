// Small source-level regression tests; these do not replace a real Next.js build or browser tests.
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
function loadSource(filename, dependencies = {}) {
  const source = fs.readFileSync(path.join(__dirname, '..', filename), 'utf8')
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } })
  const module = { exports: {} }
  new Function('require', 'module', 'exports', outputText)(name => Object.hasOwn(dependencies, name) ? dependencies[name] : require(name), module, module.exports)
  return module.exports
}

test('social URLs are restricted to expected provider and permalink formats', () => {
  const { embedUrl } = loadSource('src/content/social.ts')
  assert.equal(embedUrl('Instagram', 'https://instagram.com/p/ABC/?igsh=1'), 'https://www.instagram.com/p/ABC/')
  assert.equal(embedUrl('Threads', 'https://threads.net/@todals/post/ABC'), 'https://www.threads.com/@todals/post/ABC')
  assert.equal(embedUrl('TikTok', 'https://tiktok.com/@todals'), 'https://www.tiktok.com/@todals')
  for (const url of [null, 'https://instagram.com/todals', 'https://instagram.com.evil.example/p/ABC', 'http://instagram.com/p/ABC', 'https://evil.example/p/ABC', 'https://x@instagram.com/p/ABC']) assert.equal(embedUrl('Instagram', url), null)
})

test('project data has unique slugs and a populated overview', () => {
  const { projects } = loadSource('src/content/projects.ts')
  assert.equal(new Set(projects.map(p => p.slug)).size, projects.length)
  assert.ok(projects.filter(p => p.featured).length >= 2)
  for (const p of projects) assert.ok(p.overview.length && p.sections.length)
})

test('session checks reject wrong codes, missing/tampered/expired cookies and rotated secrets', () => {
  let cookie
  const saved = { code: process.env.PERSONAL_ACCESS_CODE, secret: process.env.SESSION_SECRET }
  const now = Date.now
  try {
    process.env.PERSONAL_ACCESS_CODE = 'test-only-access-code-long'
    process.env.SESSION_SECRET = 'test-only-secret-long-enough-for-test'
    const auth = loadSource('src/lib/auth.ts', { 'next/headers': { cookies: () => ({ get: () => cookie ? { value: cookie } : undefined }) }, 'next/navigation': { redirect: url => { throw new Error(url) } } })
    assert.equal(auth.isValidAccessCode(null), false)
    assert.equal(auth.isValidAccessCode('wrong'), false)
    assert.equal(auth.isValidAccessCode(process.env.PERSONAL_ACCESS_CODE), true)
    assert.equal(auth.hasSession(), false)
    assert.throws(() => auth.requireSession(), /login/)
    const valid = auth.createSession()
    cookie = valid
    assert.equal(auth.hasSession(), true)
    cookie = valid.replace(/.$/, valid.endsWith('0') ? '1' : '0')
    assert.equal(auth.hasSession(), false)
    cookie = valid
    Date.now = () => now() + (auth.SESSION_TTL + 1) * 1000
    assert.equal(auth.hasSession(), false)
    Date.now = now
    process.env.SESSION_SECRET += 'rotated'
    assert.equal(auth.hasSession(), false)
  } finally {
    Date.now = now
    for (const [key, value] of [['PERSONAL_ACCESS_CODE', saved.code], ['SESSION_SECRET', saved.secret]]) { if (value === undefined) delete process.env[key]; else process.env[key] = value }
  }
})
