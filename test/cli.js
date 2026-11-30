/* eslint-env mocha */

'use strict'

const assert = require('assert').strict
const { spawn } = require('child_process')
const fs = require('fs')
const os = require('os')
const path = require('path')
const bin = require('../package.json').bin.rtlcss

const configPath = './test/css/config.json'
const inputPath = './test/css/input.css'
const expectedPath = './test/css/input.expected.css'
const outputPath = './test/css/input.rtl.css'

function runCommand (cmd, args, done) {
  const child = spawn(cmd, args)
  let output = ''
  child.stderr.on('data', (data) => { output += data })
  child.stdout.on('end', () => { done(output) })
}

describe('# CLI', () => {
  it('Should not read HOMEPATH without HOMEDRIVE', (done) => {
    // Outside the repository, whose .rtlcssrc would be found first.
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rtlcss-'))
    const input = path.join(dir, 'input.css')
    fs.writeFileSync(input, 'a { left: 0 }')
    const env = { ...process.env, HOMEPATH: path.join(dir, 'missing-home') }
    delete env.HOMEDRIVE
    const child = spawn('node', [bin, input], { env })
    let output = ''
    child.stderr.on('data', (data) => { output += data })
    child.on('close', () => {
      fs.rmSync(dir, { recursive: true, force: true })
      assert.ok(!output.includes('invalid config file'), output)
      done()
    })
  })

  it('Should succeed', (done) => {
    runCommand('node', [bin, inputPath, '--config', configPath, '--silent'], (err) => {
      if (err) throw new Error(err)
      fs.readFile(expectedPath, 'utf-8', (err, expected) => {
        if (err) throw new Error(err)
        fs.readFile(outputPath, 'utf-8', (err, output) => {
          if (err) throw new Error(err)
          assert.equal(expected, output)
          fs.unlink(outputPath, () => {
            done()
          })
        })
      })
    })
  })
})
