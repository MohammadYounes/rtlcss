'use strict'

module.exports = [
  {
    should: 'Should end ignore after an empty rule',
    expected: '.empty {} .next { padding-left: 6%; }',
    input: '/* rtl:ignore */ .empty {} .next { padding-right: 6%; }',
    reversable: false
  },
  {
    should: 'Should end ignore after an empty nested container',
    expected: '@media screen { .empty {} } .next { padding-left: 6%; }',
    input: '/* rtl:ignore */ @media screen { .empty {} } .next { padding-right: 6%; }',
    reversable: false
  },
  {
    should: 'Should process value directive before !important',
    expected: 'div { right: auto !important;}',
    input: 'div { right: auto /* rtl:ignore */!important;}',
    reversable: false
  },
  {
    should: 'Should process value directive after !important',
    expected: 'div { right: auto !important;}',
    input: 'div { right: auto !important/* rtl:ignore */;}',
    reversable: false
  },
  {
    should: 'Should process value directive before value',
    expected: 'div { right: auto !important;}',
    input: 'div { right: /* rtl:ignore */auto !important;}',
    reversable: false
  },
  {
    should: 'Should keep a replacement character (U+FFFD) in a value and in its comment',
    expected: 'div { background: url("\uFFFD.png") /* \uFFFD */ right top; }',
    input: 'div { background: url("\uFFFD.png") /* \uFFFD */ left top; }',
    reversable: true
  }
]
