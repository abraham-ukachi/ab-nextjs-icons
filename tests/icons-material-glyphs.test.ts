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
* @name: Material Symbols glyphs (G3) - Tests
* @file: tests/icons-material-glyphs.test.ts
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
// 🔐 sha256 to pin the path data to the upstream files
import { createHash } from 'node:crypto'
// 📁 fs + path
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
// 🗺️ the generated map + the per-icon modules
import { abIconNames, getAbIconSvg } from '../ab-icons/icon-map'
import history from '../ab-icons/icons/history'
import wifiOff from '../ab-icons/icons/wifi_off'

const root = join(__dirname, '..', 'ab-icons') // 📁 the AbIcons folder
const read = (p: string) => readFileSync(join(root, p), 'utf8') // 📖 read one file under ab-icons/
const WEIGHTS = [100, 200, 300, 400, 500, 600, 700] as const // ⚖️ the weight axis
const pathData = (svg: string) => svg.match(/ d="([^"]+)"/)?.[1] ?? '' // ✏️ the `d` attribute of the (single) path
const sha = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 16) // 🔐 short fingerprint

// 🧾 Each row = one glyph taken UNCHANGED from Material Symbols (Outlined) 0.49.0 (Apache-2.0).
//    `hashes` = sha256 (first 16 hex) of the upstream `d` string for weights 100…700, so the test
//    fails if anyone redraws or "tidies" the data (no invented paths 🚫✍️).
const MATERIAL_GLYPHS: { name: string; entry: { outlined: string; filled?: string }; hashes: Record<number, string> }[] = [
  // 🕘 `history`: recent searches in the search drawer (G3)
  { name: 'history', entry: history, hashes: { 100: '73f1b21ec92dfdf7', 200: 'ab67ec8488d304ae', 300: 'cb1792095ecdd1a7', 400: '731972cd10c8950a', 500: '0dbcab58e6d40a1e', 600: '0eab02f0d29abde0', 700: '4ba25f2fedc60a62' } },
  // 📡 `wifi_off`: offline panel of the search drawer (G3, replaces the `error` fallback)
  { name: 'wifi_off', entry: wifiOff, hashes: { 100: '5a5f5d7e879655cf', 200: '99b05aac83be542b', 300: '3022b8b9bd9de95f', 400: '8762a054a8c4c18d', 500: 'ec452e7e5643fcc9', 600: 'e02c68f48de529ea', 700: '904e51c2f066dd1a' } },
]

describe.each(MATERIAL_GLYPHS)('$name 🔣 (Material Symbols, G3)', ({ name, entry, hashes }) => {
  it('is registered in names.json, the icon map, index.css and the README gallery', () => {
    expect(JSON.parse(read('names.json')).outlined).toContain(name) // 📋 outlined list
    expect(abIconNames).toContain(name) // 🗺️ the map
    expect(read('index.css')).toContain(`.abicon-${name} {`) // 🎨 mask class
    expect(readFileSync(join(root, '..', 'README.md'), 'utf8')).toContain(`\`${name}\``) // 🖼️ gallery row
  })

  it('is outlined only: Material draws no separate fill for it, so there is no filled copy', () => {
    for (const p of ['outlined', 'svg/outlined']) expect(existsSync(join(root, `${p}/${name}.svg`)), p).toBe(true) // ✅
    for (const p of ['filled', 'svg/filled']) expect(existsSync(join(root, `${p}/${name}.svg`)), p).toBe(false) // 🚫
    expect(entry.outlined).toContain('<svg') // 🧩 module outlined
    expect(entry.filled).toBeUndefined() // 🚫 filled falls back to outlined in getAbIconSvg
    expect(getAbIconSvg(name, 'filled')).toBe(getAbIconSvg(name, 'outlined')) // 🔁 same glyph either way
  })

  it('ships all 7 weights, each with its own upstream path data (not a stroke tweak)', () => {
    const seen = new Set<string>() // 🧮 every weight must differ
    for (const w of WEIGHTS) {
      const svg = read(`weights/${w}/${name}.svg`) // 📖
      expect(sha(pathData(svg)), `weight ${w}`).toBe(hashes[w]) // 🔐 identical to Material Symbols svg-${w}
      seen.add(pathData(svg)) // ➕
    }
    expect(seen.size).toBe(7) // ⚖️ 7 different drawings
  })

  it('renders at the default weight 200: outlined/, svg/outlined/, weights/200 and the module are the same art', () => {
    const w200 = read(`weights/200/${name}.svg`) // 📖 the weight-200 file
    expect(read(`outlined/${name}.svg`)).toBe(w200) // ✅ default art = 200
    expect(read(`svg/outlined/${name}.svg`)).toBe(w200) // ✅ the svg/ copy too
    expect(pathData(entry.outlined)).toBe(pathData(w200)) // 🧩 module carries the 200 path
    expect(getAbIconSvg(name)).toContain(pathData(w200)) // 🗺️ getAbIconSvg default = 200
    expect(read('index.css')).not.toMatch(new RegExp(`\\.abicon-w200\\.abicon-${name}`)) // 🎨 no 200 override: the base class already is 200
  })

  it('matches the set shell: 24 viewBox, currentColor, 960-grid mapped by one matrix, no strokes', () => {
    const svg = read(`outlined/${name}.svg`) // 📖
    expect(svg).toContain('viewBox="0 0 24 24"') // 📐 same as every AbIcon
    expect(svg).toContain('width="24" height="24"') // 📏
    expect(svg).toContain('aria-hidden="true"') // ♿ decorative
    expect(svg).toContain('transform="matrix(0.025 0 0 0.025 0 24)"') // 🧮 Google's 0 -960 960 960 grid → 0 0 24 24
    expect(svg).toContain('fill="currentColor"') // 🎨 follows the text colour
    expect(svg).not.toContain('stroke') // 🚫 solid outline: weight lives in the path data
  })

  it('is credited in NOTICE.md (Apache-2.0)', () => {
    const notice = read('NOTICE.md') // 📖
    expect(notice).toContain(`\`${name}\``) // 🏷️ the icon is named
    expect(notice).toContain('Material Symbols') // 🔣 the source
    expect(notice).toContain('Apache-2.0') // ⚖️ the licence
  })
})

// 🧠 the JS weight option only rewrites stroke widths, so these solid glyphs ignore it (like `github`);
//    the per-weight files / `.abicon-w<w>` classes are the way to change their weight
describe('Material glyphs and the `weight` option ⚖️', () => {
  it('getAbIconSvg(weight) leaves a solid Material glyph unchanged', () => {
    for (const name of ['history', 'wifi_off']) expect(getAbIconSvg(name, 'outlined', { weight: 700 })).toBe(getAbIconSvg(name)) // 🔁 documented: no stroke to change
  })
})
