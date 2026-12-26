'use strict'

// * stands for the image
const properties = {
  'list-style': 'square inside *',
  'list-style-image': '*',
  'border-image': '* 10 20 fill / 10px 20px / 5px round',
  'border-image-source': '*',
  '-webkit-border-image': '* 30 round',
  'mask-border': '* 30 / 10px 20px round alpha',
  'mask-border-source': '*',
  '-webkit-mask-box-image': '* 30 / 10px round',
  '-webkit-mask-box-image-source': '*',
  'shape-outside': '*'
}

const tests = []
for (const [prop, value] of Object.entries(properties)) {
  const css = (image) => `div { ${prop}: ${value.replace('*', image)}; }`
  tests.push({
    should: `Should mirror gradient in ${prop}`,
    expected: css('linear-gradient(to right, #fff, #000 10px)'),
    input: css('linear-gradient(to left, #fff, #000 10px)'),
    reversable: true
  }, {
    should: `Should not process string map in ${prop} url (default)`,
    expected: css('url(ltr/left.png)'),
    input: css('url(ltr/left.png)'),
    reversable: false
  }, {
    should: `Should process string map in ${prop} url (processUrls:true)`,
    expected: css('url(rtl/right.png)'),
    input: css('url(ltr/left.png)'),
    reversable: true,
    options: { processUrls: true }
  })
}

module.exports = [
  ...tests,
  {
    should: 'Should process string map in url inside image-set() (processUrls:true)',
    expected: 'div { list-style-image: image-set(url(right.png) 1x, url(right-2x.png) 2x); }',
    input: 'div { list-style-image: image-set(url(left.png) 1x, url(left-2x.png) 2x); }',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should not process string map in border-image data url (processUrls:true)',
    expected: 'div { border-image: url(data:image/png;base64,left) 30; }',
    input: 'div { border-image: url(data:image/png;base64,left) 30; }',
    reversable: false,
    options: { processUrls: true }
  },
  {
    should: 'Should mirror border-image gradient, slice, width and outset',
    expected: 'div { border-image: linear-gradient(to right, #fff, #000) 1 4 3 2 / 1px 4px 3px 2px / 5px 8px 7px 6px round; }',
    input: 'div { border-image: linear-gradient(to left, #fff, #000) 1 2 3 4 / 1px 2px 3px 4px / 5px 6px 7px 8px round; }',
    reversable: true
  },
  {
    should: 'Should mirror border-image slice with a vertical gradient',
    expected: 'div { border-image: linear-gradient(to bottom, #fff, #000) 0 4 0 0; }',
    input: 'div { border-image: linear-gradient(to bottom, #fff, #000) 0 0 0 4; }',
    reversable: true
  },
  {
    should: 'Should mirror border-image slice when the url changes (processUrls:true)',
    expected: 'div { border-image: url(right.png) fill 1 4 3 2 / 1px 4px 3px 2px; }',
    input: 'div { border-image: url(left.png) fill 1 2 3 4 / 1px 2px 3px 4px; }',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should not mirror border-image slice when the url stays the same (processUrls:true)',
    expected: 'div { border-image: url(a.png) 1 2 3 4 / 1px 4px 3px 2px; }',
    input: 'div { border-image: url(a.png) 1 2 3 4 / 1px 2px 3px 4px; }',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should mirror mask-border width when the image comes last',
    expected: 'div { mask-border: alpha 30 fill / 10% calc(1px + 2px) 3px auto stretch url(a.png); }',
    input: 'div { mask-border: alpha 30 fill / 10% auto 3px calc(1px + 2px) stretch url(a.png); }',
    reversable: true
  },
  {
    should: 'Should mirror border-image outset without a width',
    expected: 'div { border-image: url(a.png) 30 / / 1px 4px 3px 2px; }',
    input: 'div { border-image: url(a.png) 30 / / 1px 2px 3px 4px; }',
    reversable: true
  },
  {
    should: 'Should not change border-image width with less than four values',
    expected: 'div { border-image: url(a.png) 30 / 1px 2px 3px round stretch; }',
    input: 'div { border-image: url(a.png) 30 / 1px 2px 3px round stretch; }',
    reversable: false
  }
]
