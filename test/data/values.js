'use strict'

module.exports = [
  {
    should: 'Should mirror property value: clear',
    expected: 'div { clear:right; }',
    input: 'div { clear:left; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: direction',
    expected: 'div { direction:ltr; }',
    input: 'div { direction:rtl; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: float',
    expected: 'div { float:right; }',
    input: 'div { float:left; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: text-align',
    expected: 'div { text-align:right; }',
    input: 'div { text-align:left; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: caption-side',
    expected: 'div { caption-side:right; }',
    input: 'div { caption-side:left; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: justify-content',
    expected: 'div { justify-content:right; }',
    input: 'div { justify-content:left; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: justify-items',
    expected: 'div { justify-items:right; }',
    input: 'div { justify-items:left; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: justify-self',
    expected: 'div { justify-self:right; }',
    input: 'div { justify-self:left; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: place-content',
    expected: 'div { place-content: center right; }',
    input: 'div { place-content: center left; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: place-items',
    expected: 'div { place-items: start left; }',
    input: 'div { place-items: start right; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: place-self',
    expected: 'div { place-self: center right; }',
    input: 'div { place-self: center left; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: cursor nw',
    expected: 'div { cursor:nw-resize; }',
    input: 'div { cursor:ne-resize; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: cursor sw',
    expected: 'div { cursor:sw-resize; }',
    input: 'div { cursor:se-resize; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: cursor nesw',
    expected: 'div { cursor:nesw-resize; }',
    input: 'div { cursor:nwse-resize; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: cursor e',
    expected: 'div { cursor:w-resize; }',
    input: 'div { cursor:e-resize; }',
    reversable: true
  },
  {
    should: 'Should mirror property value: cursor e in a fallback list',
    expected: 'div { cursor:url(grab.cur), w-resize; }',
    input: 'div { cursor:url(grab.cur), e-resize; }',
    reversable: true
  },
  {
    should: 'Should keep property value as is: cursor n, s, col and row',
    expected: 'div { cursor:n-resize; } p { cursor:s-resize; } a { cursor:col-resize; } b { cursor:row-resize; }',
    input: 'div { cursor:n-resize; } p { cursor:s-resize; } a { cursor:col-resize; } b { cursor:row-resize; }',
    reversable: false
  },
  {
    should: 'Should keep property value as is: cursor ew',
    expected: 'div { cursor:ew-resize; }',
    input: 'div { cursor:ew-resize; }',
    reversable: false
  },
  {
    should: 'Should process string map in url: cursor (processUrls: true)',
    expected: '.foo { cursor: url(right.cur), url(rtl.cur), se-resize, auto }',
    input: '.foo { cursor: url(left.cur), url(ltr.cur), sw-resize, auto }',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should process string map in src(): cursor (processUrls: true)',
    expected: '.foo { cursor: src("right.cur"), src("rtl.cur"), se-resize, auto }',
    input: '.foo { cursor: src("left.cur"), src("ltr.cur"), sw-resize, auto }',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should not process string map in data url: cursor (processUrls: true)',
    expected: '.foo { cursor: url(data:image/png;base64,ltr), url(data:image/png;base64,rtl), se-resize, auto }',
    input: '.foo { cursor: url(data:image/png;base64,ltr), url(data:image/png;base64,rtl), sw-resize, auto }',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should mirror property value: transition',
    expected: '.foo { transition: right .3s ease .1s, left .3s ease .1s, margin-right .3s ease, margin-left .3s ease, padding-right .3s ease, padding-left .3s ease}',
    input: '.foo { transition: left .3s ease .1s, right .3s ease .1s, margin-left .3s ease, margin-right .3s ease, padding-left .3s ease, padding-right .3s ease}',
    reversable: true
  },
  {
    should: 'Should mirror property value: transition-property',
    expected: '.foo { transition-property: right; }',
    input: '.foo { transition-property: left; }',
    reversable: true
  },
  {
    should: 'Should not mirror shadow y when x is a math function',
    expected: 'div { box-shadow: clamp(1px, 2vw, 3px) 5px red; }',
    input: 'div { box-shadow: clamp(1px, 2vw, 3px) 5px red; }',
    reversable: true
  },
  {
    should: 'Should mirror property names: will-change',
    expected: 'div { will-change:right, transform, margin-left; }',
    input: 'div { will-change:left, transform, margin-right; }',
    reversable: true
  },
  {
    should: 'Should mirror functions in uppercase',
    expected: 'div { translate: CALC(-1*(1px + 2%)) 1px; box-shadow: VAR(--x) 1px red; background-position: CALC(100% - (1px + 2%)) 5px; }',
    input: 'div { translate: CALC(1px + 2%) 1px; box-shadow: VAR(--x) 1px red; background-position: CALC(1px + 2%) 5px; }',
    reversable: false
  }
]
