'use strict'

module.exports = [
  {
    should: 'Should not process string map in @font-face src url (default)',
    expected: '@font-face { src: url(font-ltr.woff2); }',
    input: '@font-face { src: url(font-ltr.woff2); }',
    reversable: true
  },
  {
    should: 'Should process string map in @font-face src url (processUrls:true)',
    expected: '@font-face { src: url(font-rtl.woff2); }',
    input: '@font-face { src: url(font-ltr.woff2); }',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should process string map in @font-face src() function (processUrls:true)',
    expected: '@font-face { src: src(font-rtl.woff2) format("woff2"); }',
    input: '@font-face { src: src(font-ltr.woff2) format("woff2"); }',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should not process string map in data url inside @font-face src (processUrls:true)',
    expected: '@font-face { src: url(data:font/woff2;base64,ltr); }',
    input: '@font-face { src: url(data:font/woff2;base64,ltr); }',
    reversable: true,
    options: { processUrls: true }
  }
]
