/* 
* @license MIT
* ~~~~~~~~~~~~
* ab-nextjs-icons
* ~~~~~~~~~~~~ 
* Copyright (c) 2026 Abraham Ukachi. The abElements Project.
*
* Permission is hereby granted, free of charge, to any person obtaining a copy
* of this software and associated documentation files (the 'Software'), to deal
* in the Software without restriction, including without limitation the rights
* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
* copies of the Software, and to permit persons to whom the Software is
* furnished to do so, subject to the following conditions: 
*  
* The above copyright notice and this permission notice shall be included in all 
* copies or substantial portions of the Software. 
*
* THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER 
* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, 
* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
* SOFTWARE.
*
* @project: ab-nextjs-icons
* @name: Package exports map (G21) - Tests
* @file: tests/icons-exports-map.test.ts
* @type: Vitest
* @authors: Abraham Ukachi <abrahamukachi@gmail.com>
*/

/*
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
* MOTTO: We'll always do more 😜!!!
* !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
*/


// 🧪 vitest
import { describe, expect, it } from 'vitest'
// 📁 fs + path + module (self-reference needs a require rooted in this package)
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'

const root = join(__dirname, '..') // 📦 the package root
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) // 📖 package.json
const exportsMap = pkg.exports as Record<string, unknown> // 🗺️ the map under test
const req = createRequire(join(root, 'package.json')) // 🔗 `require('ab-nextjs-icons/…')` resolves through "exports" (self-reference)

// 🧭 every deep import the abElements packages and demos use today (0.2.x), so the map must not break them
const IN_USE = [
  'ab-icons', // 🔣 getAbIconSvg, names, weights…
  'ab-icons/icons/home', // 🧩 per-icon module (components AbIcon)
  'ab-icons/icons/history', // 🕘 G3
  'ab-icons/icons/wifi_off', // 📡 G3
  'ab-icons/outlined/github.svg', // 🐙 raw svg (components)
  'ab-icons/names.json', // 🗂️ icon browser
  'ab-icons/index.css', // 🎨 mask classes
  'ab-icons/weight.css', // 🏋️ weight classes
  'ab-icons/weights/400/home.svg', // ⚖️ pre-rendered weights
  'ab-icons/filled/home.svg', // ⬛
  'ab-icons/svg/outlined/home.svg', // 📁 svg/ copy
  'css/material-icons.css', // 🎨 theme imports this
  'logos', // 🏷️ README: import { AbElementsLogo } from "ab-nextjs-icons/logos"
  'logos/ab-logo.svg', // 🏷️
  'pics', // 🖼️
  'pics/me.jpg', // 🖼️
  'launchers', // 🚀
  'launchers/ab-contained-launcher.svg', // 🚀
  'ant-design-icons/index.css', // 🐜
  'package.json', // 📦 tooling reads it
]

describe('exports map (G21) 🗺️', () => {
  it('has an "exports" field that lists the entry points from the scope', () => {
    expect(exportsMap).toBeTruthy() // ✅ the field exists
    for (const key of ['.', './ab-icons', './ab-icons/names.json', './ab-icons/index.css', './ab-icons/weight.css', './ab-icons/icons/*', './logos/*']) {
      expect(Object.keys(exportsMap), key).toContain(key) // 🎯 the list agreed in the scope
    }
  })

  it('keeps main / module / types for tools that ignore "exports"', () => {
    expect(pkg.main).toBe('dist/index.js') // 🧱
    expect(pkg.module).toBe('dist/index.mjs') // 🧱
    expect(pkg.types).toBe('dist/index.d.ts') // 🧱
  })

  it('points "." at dist with matching types for ESM and CJS', () => {
    const dot = exportsMap['.'] as Record<string, Record<string, string>> // 🎯
    expect(dot.import).toEqual({ types: './dist/index.d.mts', default: './dist/index.mjs' }) // 📦 ESM
    expect(dot.require).toEqual({ types: './dist/index.d.ts', default: './dist/index.js' }) // 📦 CJS
  })

  it('every non-dist target exists (dist is built later, so only its shape is checked above)', () => {
    for (const [key, target] of Object.entries(exportsMap)) {
      if (key === '.') continue // ⏭️ dist
      const t = target as string // 🎯 a plain string target
      expect(t.startsWith('./'), key).toBe(true) // 📍 relative
      if (!key.includes('*')) {
        expect(existsSync(join(root, t)), `${key} → ${t}`).toBe(true) // ✅ exact target exists
      } else {
        // 🌟 pattern: the folder must exist and hold at least one file with the right suffix
        const [dir, suffix] = t.split('*') // ✂️ "./ab-icons/icons/" + ".ts"
        const files = readdirSync(join(root, dir), { recursive: true, withFileTypes: true }).filter((e) => e.isFile()) // 📂 (weights/ is nested)
        expect(files.some((f) => f.name.endsWith(suffix)), `${key} → ${t}`).toBe(true) // ✅
      }
    }
  })

  it('still resolves every deep import in use today', () => {
    for (const sub of IN_USE) {
      const hit = req.resolve(`ab-nextjs-icons/${sub}`) // 🔗 throws ERR_PACKAGE_PATH_NOT_EXPORTED if the map misses it
      expect(existsSync(hit), sub).toBe(true) // ✅ and the file is there
    }
  })

  it('resolves the per-icon pattern to the .ts module without an extension', () => {
    expect(req.resolve('ab-nextjs-icons/ab-icons/icons/arrow_back')).toBe(join(root, 'ab-icons/icons/arrow_back.ts')) // 🧩
    expect(req.resolve('ab-nextjs-icons/ab-icons')).toBe(join(root, 'ab-icons/index.ts')) // 🔣
  })

  it('covers every public folder in "files" (each one is reachable through some export)', () => {
    const keys = Object.keys(exportsMap) // 🗝️
    for (const f of pkg.files as string[]) {
      if (f.startsWith('!') || f === 'dist' || !statSync(join(root, f)).isDirectory()) continue // ⏭️ negations, single files (README, LICENSE, CHANGELOG), dist (the "." entry)
      expect(keys.some((k) => k === `./${f}` || k.startsWith(`./${f}/`)), `files: ${f}`).toBe(true) // 🌍
    }
  })

  it('keeps everything else private (sources, scripts, tests are not importable)', () => {
    for (const sub of ['src/index.ts', 'scripts/check-dist.mjs', 'tests/exports.test.ts', 'ab-icons/icon-map.ts', 'ab-icons/scope-ids.ts', 'docs/readme-icon-previews/README.md']) {
      expect(() => req.resolve(`ab-nextjs-icons/${sub}`), sub).toThrow(/not defined by "exports"|ERR_PACKAGE_PATH_NOT_EXPORTED/) // 🔒
    }
  })
})

// 📖 the docs must tell people what the map allows
describe('exports map docs 📖', () => {
  const readme = readFileSync(join(root, 'README.md'), 'utf8') // 📖 root README
  const abReadme = readFileSync(join(root, 'ab-icons', 'README.md'), 'utf8') // 📖 ab-icons/README.md (generated)
  it('README lists every subpath family of the map', () => {
    expect(readme).toContain('#### Entry points (`exports`, since 0.3.0)') // 🧭 the section
    for (const sub of ['ab-nextjs-icons/ab-icons', 'ab-icons/icons/<name>', 'ab-icons/names.json', 'ab-icons/index.css', 'css/*', 'logos', 'package.json']) expect(readme, sub).toContain(sub) // 🗺️
    expect(readme).toContain('ERR_PACKAGE_PATH_NOT_EXPORTED') // 🔒 what happens off the map
  })
  it('ab-icons/README.md explains why solid glyphs ignore the weight option', () => {
    expect(abReadme).toContain('Solid glyphs') // ⚖️
    for (const name of ['github', 'history', 'wifi_off']) expect(abReadme, name).toContain(name) // 🔣
    expect(abReadme).toContain('weights/<w>/<name>.svg') // 🏋️ the way to change their weight
  })
})
