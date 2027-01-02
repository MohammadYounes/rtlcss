/* eslint-env mocha */

'use strict'

const postcss = require('postcss')
const assert = require('assert').strict
const rtlcss = require('..')

const tests = {
  '# Background:': require('./data/background.js'),
  '# Background Image:': require('./data/background-image.js'),
  '# Background Position:': require('./data/background-position.js'),
  '# Object Position:': require('./data/object-position.js'),
  '# Mask:': require('./data/mask.js'),
  '# Images:': require('./data/images.js'),
  '# Shapes:': require('./data/shapes.js'),
  '# Properties:': require('./data/properties.js'),
  '# Values:': require('./data/values.js'),
  '# Values (N Value Syntax):': require('./data/values-n-syntax.js'),
  '# Transforms:': require('./data/transforms.js'),
  '# Transform Origin:': require('./data/transform-origin.js'),
  '# Perspective Origin:': require('./data/perspective-origin.js'),
  '# Translate and Rotate:': require('./data/translate-rotate.js'),
  '# Anchor Positioning:': require('./data/anchor-positioning.js'),
  '# RTLCSS (Options):': require('./data/rtlcss-options.js'),
  '# RTLCSS (Directives):': require('./data/rtlcss-directives.js'),
  '# RTLCSS (String Map):': require('./data/rtlcss-stringMap.js'),
  '# RTLCSS (Plugins):': require('./data/rtlcss-plugins.js'),
  '# RTLCSS (Hooks):': require('./data/rtlcss-hooks.js'),
  '# Font Face:': require('./data/font-face.js'),
  '# Special:': require('./data/special.js'),
  '# Variables:': require('./data/variables.js'),
  '# Regression:': require('./data/regression.js'),
  '# Running RTLCSS as a postcss plugin after other plugins': require('./data/rtlcss-with-external-postcss-plugins.js')
}
for (const [key, group] of Object.entries(tests)) {
  describe(key, () => {
    for (const item of group) {
      ((test) => {
        it(test.should, (done) => {
          const inputProcessed = postcss(
            [
              ...(test.postcssPlugin ? [test.postcssPlugin] : []),
              rtlcss(test.options, test.plugins, test.hooks)
            ]
          ).process(test.input).css
          assert.equal(inputProcessed, test.expected)
          done()
        })
      })(item)

      if (item.reversable) {
        ((test) => {
          it(`${test.should} <REVERSED>`, (done) => {
            const inputProcessed = postcss(
              [
                ...(test.postcssPlugin ? [test.postcssPlugin] : []),
                rtlcss(test.options, test.plugins, test.hooks)
              ]
            ).process(test.expected).css
            assert.equal(inputProcessed, test.input)
            done()
          })
        })(item)
      }
    }
  })
}

describe('# Consecutive runs:', () => {
  const run = (processor, input) => processor.process(input, { from: undefined }).css

  it('Should not apply an unclosed directive to the next run', () => {
    run(postcss([rtlcss()]), '.a { float: left /*rtl:remove*/ }')
    assert.equal(run(postcss([rtlcss()]), '.b { float: left; }'), '.b { float: right; }')
  })

  it('Should not apply a directive from a run that failed', () => {
    const failing = { postcssPlugin: 'failing', Declaration () { throw new Error('failed') } }
    assert.throws(() => run(postcss([rtlcss(), failing]), '/*rtl:begin:ignore*/ .a { float: left; }'), /failed/)
    assert.equal(run(postcss([rtlcss()]), '.b { float: left; }'), '.b { float: right; }')
  })

  it('Should not carry options set by a directive over to the next run', () => {
    const processor = postcss([rtlcss()])
    run(processor, '/*rtl:options:{"autoRename":true}*/ .a { color: red; }')
    assert.equal(run(processor, '.left { color: red; }'), '.left { color: red; }')
  })

  it('Should not pair selectors from different runs (autoRenameStrict)', () => {
    const processor = postcss([rtlcss({ autoRename: true, autoRenameStrict: true })])
    run(processor, '.left { color: red; }')
    assert.equal(run(processor, '.right { color: red; }'), '.right { color: red; }')
  })

  it('Should warn only about selectors without a pair (autoRenameStrict)', () => {
    const processor = postcss([rtlcss({ autoRename: true, autoRenameStrict: true })])
    const { root, messages } = processor.process('.a { top: 0; } .left { top: 0; } .right { top: 0; } .to-left { top: 0; }', { from: undefined })
    assert.deepEqual(messages.map(({ node }) => node), [root.last])
  })

  it('Should not flip the same root twice', () => {
    const processor = postcss([rtlcss()])
    const { root } = processor.process('.a { float: left; }', { from: undefined })
    assert.equal(run(processor, root), '.a { float: right; }')
  })

  it('Should keep parallel runs apart', async () => {
    const slow = { postcssPlugin: 'slow', Once: () => new Promise((resolve) => setTimeout(resolve, 5)) }
    const processor = postcss([rtlcss(), slow])
    const results = await Promise.all([
      '.a { float: left /*rtl:remove*/ }',
      '.b { float: left; }'
    ].map((input) => processor.process(input, { from: undefined })))
    assert.equal(results[1].css, '.b { float: right; }')
  })

  it('Should keep the options of parallel runs apart', async () => {
    const slow = { postcssPlugin: 'slow', Declaration: () => new Promise((resolve) => setTimeout(resolve, 5)) }
    const input = '.a { transform-origin: 1px; } .b { transform-origin: 2px; }'
    const useCalc = `/*rtl:begin:options:{"useCalc":true}*/ ${input} /*rtl:end:options*/ .c { transform-origin: 3px; }`
    const results = await Promise.all([useCalc, input, useCalc]
      .map((input) => postcss([rtlcss(), slow]).process(input, { from: undefined })))
    const expected = '.a { transform-origin: calc(100% - 1px); } .b { transform-origin: calc(100% - 2px); } .c { transform-origin: 3px; }'
    assert.deepEqual(results.map(({ css }) => css.trim()), [expected, input, expected])
  })
})
