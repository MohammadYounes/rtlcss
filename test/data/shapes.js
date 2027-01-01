'use strict'

const shapes = [
  ['polygon()', 'polygon(0 0, 75% 0, 100% 50%, 12.5% 10px)', 'polygon(100% 0, 25% 0, 0% 50%, 87.5% 10px)'],
  ['polygon() with a fill rule', 'polygon(evenodd, 10% 20%, 30% 40%)', 'polygon(evenodd, 90% 20%, 70% 40%)', true],
  ['polygon() with a radius', 'polygon(round 5px, 10% 20%, 30% 40%)', 'polygon(round 5px, 90% 20%, 70% 40%)', true],
  ['polygon() with lengths', 'polygon(10px 0, -5px 10%)', 'polygon(calc(100% - 10px) 0, calc(100% - -5px) 10%)', false, { useCalc: true }],
  ['polygon() with functions', 'polygon(calc(50% + 5px) 0, var(--x) 1px, min(1px, 2%) 0)', 'polygon(calc(100% - (50% + 5px)) 0, calc(100% - var(--x)) 1px, calc(100% - min(1px, 2%)) 0)', false, { useCalc: true }],
  ['circle() without a position', 'circle(50%)', 'circle(50%)', true],
  ['circle() with keywords', 'circle(at left top)', 'circle(at right top)', true],
  ['circle() with mixed-case keywords', 'circle(at TOP RIGHT)', 'circle(at TOP left)'],
  ['circle() with lengths', 'circle(40px at 20px 30px)', 'circle(40px at right 20px top 30px)'],
  ['ellipse()', 'ellipse(130px 140px at 20% 20%)', 'ellipse(130px 140px at 80% 20%)', true],
  ['ellipse() with edge offsets', 'ellipse(1px 2px at right 10px top 5px)', 'ellipse(1px 2px at left 10px top 5px)', true],
  ['inset()', 'inset(1px 2px 3px 4px)', 'inset(1px 4px 3px 2px)', true],
  ['inset() with two values', 'inset(1px 2px)', 'inset(1px 2px)', true],
  ['inset() with a radius', 'inset(1px 2px 3px 4px round 5px 6px 7px 8px / 1px 2px)', 'inset(1px 4px 3px 2px round 6px 5px 8px 7px / 2px 1px)', true],
  ['a shape with a reference box', 'margin-box circle(50% at 25% 50%)', 'margin-box circle(50% at 75% 50%)', true],
  ['path()', 'path("M0 0L10 10")', 'path("M0 0L10 10")', true]
]

const tests = []
for (const prop of ['clip-path', '-webkit-clip-path', 'shape-outside']) {
  for (const [name, input, expected, reversable = false, options] of shapes) {
    tests.push({
      should: `Should mirror ${name} in ${prop}`,
      expected: `div { ${prop}: ${expected}; }`,
      input: `div { ${prop}: ${input}; }`,
      reversable,
      options
    })
  }
}

module.exports = [
  ...tests,
  {
    should: 'Should not mirror polygon() with a length when useCalc is off',
    expected: 'div { clip-path: polygon(10px 0, 90% 10%); }',
    input: 'div { clip-path: polygon(10px 0, 90% 10%); }',
    reversable: false
  },
  {
    should: 'Should not process string map in url with a fragment only (processUrls:true)',
    expected: 'div { clip-path: url(#left); mask: url("#fade-left"); }',
    input: 'div { clip-path: url(#left); mask: url("#fade-left"); }',
    reversable: false,
    options: { processUrls: true }
  },
  {
    should: 'Should process string map in url with a file and a fragment (processUrls:true)',
    expected: 'div { clip-path: url(shapes.svg#right); }',
    input: 'div { clip-path: url(shapes.svg#left); }',
    reversable: true,
    options: { processUrls: true }
  }
]
