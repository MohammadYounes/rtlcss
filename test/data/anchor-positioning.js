'use strict'

module.exports = [
  {
    should: 'Should mirror the side of anchor() in left and right',
    expected: 'div { right: anchor(left); left: anchor(--menu right); }',
    input: 'div { left: anchor(right); right: anchor(--menu left); }',
    reversable: true
  },
  {
    should: 'Should mirror the side of anchor() inside calc() and in fallbacks',
    expected: 'div { right: calc(anchor(left --menu) + 5px); right: anchor(--a left, anchor(--b right, 10px)); }',
    input: 'div { left: calc(anchor(right --menu) + 5px); left: anchor(--a right, anchor(--b left, 10px)); }',
    reversable: true
  },
  {
    should: 'Should mirror the side of anchor() after a name in var()',
    expected: 'div { right: anchor(var(--left) left); right: anchor(var(--a, --b) left, 10px); }',
    input: 'div { left: anchor(var(--left) right); left: anchor(var(--a, --b) right, 10px); }',
    reversable: true
  },
  {
    should: 'Should mirror the side of anchor() in inset',
    expected: 'div { inset: anchor(bottom) anchor(left) auto 0; }',
    input: 'div { inset: anchor(bottom) 0 auto anchor(right); }',
    reversable: true
  },
  {
    should: 'Should mirror the side of anchor() in inset-inline',
    expected: 'div { inset-inline: anchor(right) anchor(left); inset-inline-start: anchor(left); }',
    input: 'div { inset-inline: anchor(left) anchor(right); inset-inline-start: anchor(right); }',
    reversable: true
  },
  {
    should: 'Should not mirror names, logical sides or percentages of anchor()',
    expected: 'div { right: anchor(--menu-left left); right: anchor(end); right: anchor(20%); right: anchor(--right inside); }',
    input: 'div { left: anchor(--menu-left right); left: anchor(end); left: anchor(20%); left: anchor(--right inside); }',
    reversable: true
  },
  {
    should: 'Should mirror position-area',
    expected: 'div { position-area: right; position-area: top span-left; position-area: center left; }',
    input: 'div { position-area: left; position-area: top span-right; position-area: center right; }',
    reversable: true
  },
  {
    should: 'Should not change position-area without left or right',
    expected: 'div { position-area: bottom span-all; position-area: end; }',
    input: 'div { position-area: bottom span-all; position-area: end; }',
    reversable: true
  },
  {
    should: 'Should mirror position-try and position-try-fallbacks, but not names',
    expected: 'div { position-try-fallbacks: right, --to-left, flip-inline; position-try: most-width bottom span-left; }',
    input: 'div { position-try-fallbacks: left, --to-left, flip-inline; position-try: most-width bottom span-right; }',
    reversable: true
  },
  {
    should: 'Should mirror declarations in @position-try',
    expected: '@position-try --to-left { left: anchor(right); position-area: right; }',
    input: '@position-try --to-left { right: anchor(left); position-area: left; }',
    reversable: true
  }
]
