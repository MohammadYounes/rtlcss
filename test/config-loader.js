/* eslint-env mocha */

'use strict'

const assert = require('assert').strict
const fs = require('fs')
const os = require('os')
const path = require('path')

const loaderPath = require.resolve('../lib/config-loader')

describe('# Config loader', () => {
  it('Should not read HOMEPATH without HOMEDRIVE', () => {
    // Outside the repository, whose .rtlcssrc would be found first.
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rtlcss-'))
    const saved = { HOMEDRIVE: process.env.HOMEDRIVE, HOMEPATH: process.env.HOMEPATH }
    delete process.env.HOMEDRIVE
    process.env.HOMEPATH = path.join(dir, 'missing-home')
    delete require.cache[loaderPath]
    try {
      const loader = require(loaderPath)
      assert.doesNotThrow(() => loader.load(null, dir))
    } finally {
      for (const key in saved) {
        if (saved[key] === undefined) delete process.env[key]
        else process.env[key] = saved[key]
      }
      delete require.cache[loaderPath]
      fs.rmdirSync(dir)
    }
  })
})
