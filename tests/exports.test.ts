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
* @name: Package exports - Tests
* @file: tests/exports.test.ts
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
// 📦 the package root (no runtime exports as of 0.3.0)
import * as root from '../src/index'
// 🏷️ logo barrel
import * as logos from '../logos/index'

describe('package exports', () => {
  it('the package root no longer exports hello or a stale version 🧹', () => {
    expect(root).not.toHaveProperty('hello') // 🚫 stub removed in 0.3.0
    expect(root).not.toHaveProperty('version') // 🚫 was stuck at '0.1.2'; use package.json
    expect(Object.keys(root)).toEqual([]) // 🧱 empty module
  })

  it('exports logo modules from logos/', () => {
    expect(logos.AbElementsLogo).toBeTruthy() // 🏷️
    expect(logos.AbLogo).toBeTruthy() // 🏷️
    expect(logos.AbLogoDark).toBeTruthy() // 🌙
    expect(logos.AbLogoLight).toBeTruthy() // ☀️
    expect(logos.AbrahamUkachiLogo).toBeTruthy() // 👤
    expect(logos.GithubLogo).toBeTruthy() // 🐙
    expect(logos.NextLogo).toBeTruthy() // ▲ Next
    expect(logos.VercelLogo).toBeTruthy() // ▲ Vercel
  })
})
