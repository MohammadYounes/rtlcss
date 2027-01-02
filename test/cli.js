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

  describe('Separate source maps', () => {
    let dir, config, source

    beforeEach(() => {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rtlcss-'))
      config = path.join(dir, 'config.json')
      source = path.join(dir, 'src', 'sub', 'a.css')
      fs.mkdirSync(path.dirname(source), { recursive: true })
      fs.writeFileSync(config, '{ "map": { "inline": false } }')
      fs.writeFileSync(source, '.a { float: left; }')
    })

    // fs.rmSync needs Node 14.14
    afterEach(() => (fs.rmSync || fs.rmdirSync)(dir, { recursive: true }))

    function assertMap (output) {
      const map = JSON.parse(fs.readFileSync(`${output}.map`, 'utf-8'))
      assert.match(fs.readFileSync(output, 'utf-8'), /sourceMappingURL=a\.rtl\.css\.map /)
      assert.equal(map.file, 'a.rtl.css')
      assert.equal(path.resolve(path.dirname(output), map.sources[0]), source)
    }

    it('Should be written next to the output file', (done) => {
      const output = path.join(dir, 'a.rtl.css')
      runCommand('node', [bin, source, output, '--config', config, '--silent'], (err) => {
        if (err) throw new Error(err)
        assertMap(output)
        done()
      })
    })

    it('Should name each file when processing a directory', (done) => {
      const output = path.join(dir, 'dist')
      runCommand('node', [bin, '-d', path.join(dir, 'src'), output, '--config', config, '--silent'], (err) => {
        if (err) throw new Error(err)
        assertMap(path.join(output, 'sub', 'a.rtl.css'))
        done()
      })
    })
  })

  describe('Exclude', () => {
    let dir

    beforeEach(() => {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rtlcss-'))
      for (const name of ['a.css', 'a.rtl.css', 'a-ar.css']) {
        fs.writeFileSync(path.join(dir, name), '.a { float: left; }')
      }
    })

    // fs.rmSync needs Node 14.14
    afterEach(() => (fs.rmSync || fs.rmdirSync)(dir, { recursive: true }))

    function assertOutput (args, expected, done) {
      const output = path.join(dir, 'dist')
      runCommand('node', [bin, '-d', dir, output, '--silent', ...args], (err) => {
        if (err) throw new Error(err)
        assert.deepEqual(fs.readdirSync(output).sort(), expected)
        done()
      })
    }

    it('Should process every file by default', (done) => {
      assertOutput([], ['a-ar.rtl.css', 'a.rtl.css', 'a.rtl.rtl.css'], done)
    })

    it('Should skip files having the default output extension', (done) => {
      assertOutput(['-x'], ['a-ar.rtl.css', 'a.rtl.css'], done)
    })

    it('Should skip files having the given output extension', (done) => {
      assertOutput(['--exclude', '--ext', '-ar.css'], ['a-ar.css', 'a.rtl-ar.css'], done)
    })
  })

  describe('Exit codes', () => {
    let dir

    beforeEach(() => {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rtlcss-'))
      fs.writeFileSync(path.join(dir, 'a.css'), '.a { float: left; }')
      fs.writeFileSync(path.join(dir, 'bad.css'), '.a { float: left;')
      fs.mkdirSync(path.join(dir, 'x.css.d'))
      fs.writeFileSync(path.join(dir, 'x.css.d/a.css'), '.a { float: left; }')
      fs.mkdirSync(path.join(dir, 'broken'))
      fs.writeFileSync(path.join(dir, 'broken/a.css'), '.a { float: left; }')
      fs.writeFileSync(path.join(dir, 'broken/.rtlcssrc'), '{')
    })

    // fs.rmSync needs Node 14.14
    afterEach(() => (fs.rmSync || fs.rmdirSync)(dir, { recursive: true }))

    const cases = [
      ['0 for a converted file', 0, ['a.css']],
      ['0 for a file in a folder with .css in its name', 0, ['x.css.d/a.css']],
      ['1 for an unknown flag', 1, ['--unknown']],
      ['1 for -d without a folder', 1, ['-d']],
      ['1 for a broken config file', 1, ['broken/a.css']],
      ['2 for a syntax error', 2, ['bad.css']],
      ['2 for a missing source file', 2, ['missing.css']],
      ['2 for a missing source folder', 2, ['-d', 'missing']],
      ['2 for a folder without -d', 2, ['.']],
      ['2 for a missing output folder', 2, ['a.css', 'missing/a.css']]
    ]
    for (const [should, expected, args] of cases) {
      it(`Should exit with ${should}`, (done) => {
        spawn('node', [path.resolve(bin), ...args], { cwd: dir }).on('close', (code) => {
          assert.equal(code, expected)
          done()
        })
      })
    }
  })

  describe('JavaScript config', () => {
    const config = `module.exports = {
      options: { autoRename: true },
      plugins: [{
        name: 'test',
        priority: 1,
        directives: { control: {}, value: [] },
        processors: [{ expr: /^color$/, action: (prop, value) => ({ prop, value: 'blue' }) }]
      }],
      hooks: { post (root) { root.append('.post { top: 0 }') } }
    }`
    let dir

    beforeEach(() => {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rtlcss-'))
      fs.writeFileSync(path.join(dir, 'a.css'), '.a { float: left; color: red } .left { top: 0 }')
    })

    // fs.rmSync needs Node 14.14
    afterEach(() => (fs.rmSync || fs.rmdirSync)(dir, { recursive: true }))

    for (const name of ['rtlcss.config.js', 'rtlcss.config.cjs']) {
      it(`Should load options, plugins and hooks from ${name}`, (done) => {
        fs.writeFileSync(path.join(dir, name), config)
        runCommand('node', [bin, path.join(dir, 'a.css'), '--config', path.join(dir, name), '--silent'], (err) => {
          if (err) throw new Error(err)
          const output = fs.readFileSync(path.join(dir, 'a.rtl.css'), 'utf-8')
          assert.equal(output, '.a { float: right; color: blue } .right { top: 0 } .post { top: 0 }')
          done()
        })
      })

      it(`Should find ${name} without --config`, (done) => {
        fs.writeFileSync(path.join(dir, name), config)
        assertFound('.a { float: right; color: blue } .right { top: 0 } .post { top: 0 }', done)
      })
    }

    it('Should find a JavaScript config in a parent folder', (done) => {
      fs.writeFileSync(path.join(dir, 'rtlcss.config.cjs'), config)
      fs.mkdirSync(path.join(dir, 'css'))
      fs.renameSync(path.join(dir, 'a.css'), path.join(dir, 'css', 'a.css'))
      assertFound('.a { float: right; color: blue } .right { top: 0 } .post { top: 0 }', done, 'css')
    })

    it('Should prefer a JSON config', (done) => {
      fs.writeFileSync(path.join(dir, 'rtlcss.config.cjs'), config)
      fs.writeFileSync(path.join(dir, '.rtlcssrc'), '{ "options": { "autoRename": false } }')
      assertFound('.a { float: right; color: red } .left { top: 0 }', done)
    })

    function assertFound (expected, done, folder = '') {
      runCommand('node', [bin, path.join(dir, folder, 'a.css'), '--silent'], (err) => {
        if (err) throw new Error(err)
        assert.equal(fs.readFileSync(path.join(dir, folder, 'a.rtl.css'), 'utf-8'), expected)
        done()
      })
    }
  })
})
