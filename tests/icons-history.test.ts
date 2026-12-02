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
* @name: history (original stroke glyph) - Tests
* @file: tests/icons-history.test.ts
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
// 📁 fs + path
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
// 🗺️ the generated map + the per-icon module
import { abIconNames, getAbIconSvg } from '../ab-icons/icon-map'
import history from '../ab-icons/icons/history'

const root = join(__dirname, '..', 'ab-icons') // 📁 the AbIcons folder
const read = (p: string) => readFileSync(join(root, p), 'utf8') // 📖 one file under ab-icons/
const WEIGHTS = [100, 200, 300, 400, 500, 600, 700] as const // ⚖️ the weight axis
// 📏 stroke px for each weight (same map as abIconWeightStroke)
const STROKE: Record<number, string> = { 100: '1.0', 200: '1.25', 300: '1.5', 400: '1.85', 500: '2.2', 600: '2.5', 700: '2.85' }
const strokes = (svg: string) => [...svg.matchAll(/stroke-width="([^"]+)"/g)].map((m) => m[1]) // ✏️ every stroke-width

describe('history 🕘 (original stroke glyph)', () => {
  it('is registered in names.json, the icon map and index.css', () => {
    expect(JSON.parse(read('names.json')).outlined).toContain('history') // 📋 outlined list
    expect(abIconNames).toContain('history') // 🗺️ the map
    expect(read('index.css')).toContain('.abicon-history {') // 🎨 mask class
  })

  it('is outlined only: no filled copy, and filled falls back to outlined', () => {
    for (const p of ['outlined', 'svg/outlined']) expect(existsSync(join(root, `${p}/history.svg`)), p).toBe(true) // ✅
    for (const p of ['filled', 'svg/filled']) expect(existsSync(join(root, `${p}/history.svg`)), p).toBe(false) // 🚫
    expect(history.outlined).toContain('<svg') // 🧩 module outlined
    expect(history.filled).toBeUndefined() // 🚫 no filled variant
    expect(getAbIconSvg('history', 'filled')).toBe(getAbIconSvg('history', 'outlined')) // 🔁 fallback
  })

  it('ships all 7 weights, with the set stroke widths, and default art is weight 200', () => {
    for (const w of WEIGHTS) {
      const svg = read(`weights/${w}/history.svg`) // 📖
      expect(existsSync(join(root, `weights/${w}/history.svg`)), String(w)).toBe(true) // ✅
      expect(new Set(strokes(svg)), `weight ${w}`).toEqual(new Set([STROKE[w]])) // 📏 one stroke per weight
    }
    const w200 = read('weights/200/history.svg') // 📖
    expect(read('outlined/history.svg')).toBe(w200) // ✅ default art = 200
    expect(read('svg/outlined/history.svg')).toBe(w200) // ✅ the svg/ copy too
    expect(history.outlined).toContain('stroke-width="1.25"') // 🧩 module is 200
    expect(read('index.css')).not.toMatch(/\.abicon-w200\.abicon-history/) // 🎨 no 200 override: the base class already is 200
  })

  it('matches the set style: 24 viewBox, currentColor, round strokes at 1.25 (default weight)', () => {
    const svg = read('outlined/history.svg') // 📖
    expect(svg).toContain('viewBox="0 0 24 24"') // 📐
    expect(svg).toContain('width="24" height="24"') // 📏
    expect(svg).toContain('aria-hidden="true"') // ♿ decorative
    expect(svg).toContain('currentColor') // 🎨 follows the text colour
    expect(svg).toContain('stroke-linecap="round"') // ⭕
    for (const sw of strokes(svg)) expect(sw).toBe('1.25') // ✏️ default weight 200
    expect(svg).not.toMatch(/fill="(?!none)[^"]*"/) // 🚫 stroke-only (no solid fills)
  })

  it('is original stroke geometry, not the 0.3.0 Material Symbols copy', () => {
    const svg = read('outlined/history.svg') // 📖
    expect(svg).not.toContain('matrix(0.025 0 0 0.025 0 24)') // 🚫 the 0.3.0 Material wrapper
    expect(svg).not.toMatch(/M477-160|M477-140/) // 🚫 Google 960-grid path data
  })

  it('getAbIconSvg(weight) now changes the stroke width', () => {
    const def = getAbIconSvg('history')! // ⚖️ default 200
    const w400 = getAbIconSvg('history', 'outlined', { weight: 400 })! // ⚖️
    const w700 = getAbIconSvg('history', 'outlined', { weight: 700 })! // ⚖️
    expect(new Set(strokes(def))).toEqual(new Set(['1.25'])) // ✏️ 200
    expect(new Set(strokes(w400))).toEqual(new Set(['1.85'])) // ✏️ 400
    expect(new Set(strokes(w700))).toEqual(new Set(['2.85'])) // ✏️ 700
    expect(w700).not.toBe(def) // 🔁 not a no-op any more
  })

  it('the --abicon-weight helper and .abicon-w<w> mask classes apply to history', () => {
    const css = read('index.css') // 🎨 mask classes
    const weightCss = read('weight.css') // 🏋️ inline-svg helper
    for (const w of [100, 300, 400, 500, 600, 700]) {
      expect(css).toContain(`.abicon-w${w}.abicon-history:not(.abicon-filled)`) // 🎯 class picks the pre-rendered file
      expect(css).toContain(`url("/ab-icons/weights/${w}/history.svg")`) // 📁
      expect(css).toContain(`.abicon-history:not(.abicon-filled)[style*="--abicon-wght: ${w}"]`) // 🎨 the CSS variable hook for this icon
    }
    expect(weightCss).toContain('--abicon-weight: 700') // 🏋️ inline axis
    expect(weightCss).toContain('--abicon-stroke: 2.85') // 📏 maps to the 700 stroke
    expect(weightCss).toContain('stroke-width: var(--abicon-stroke, 1.25)') // 🖌️ overrides the SVG stroke
  })
})
