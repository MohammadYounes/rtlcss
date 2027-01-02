'use strict'

module.exports = [
  {
    should: 'Should not rename selectors unless a pair exits (autoRename:true,autoRenameStrict:true )',
    expected: '.right .rtl .bright .ultra { display:block; }',
    input: '.right .rtl .bright .ultra { display:block; }',
    reversable: true,
    options: { autoRename: true, autoRenameStrict: true }
  },
  {
    should: 'Should rename selectors only if a pair exits (autoRename:true,autoRenameStrict:true )',
    expected: '.left { display:block; } .right { display:none; }',
    input: '.right { display:block; } .left { display:none; }',
    reversable: true,
    options: { autoRename: true, autoRenameStrict: true }
  },
  {
    should: 'Should rename every rule of a pair (autoRename:true,autoRenameStrict:true )',
    expected: '.left { display:block; } @media print { .left { display:flex; } } .right { display:none; }',
    input: '.right { display:block; } @media print { .right { display:flex; } } .left { display:none; }',
    reversable: true,
    options: { autoRename: true, autoRenameStrict: true }
  },
  {
    should: 'Should not rename selectors having directional decl. (default)',
    expected: '.right .rtl .bright .ultra { display:block; right:0; }',
    input: '.right .rtl .bright .ultra { display:block; left:0; }',
    reversable: true
  },
  {
    should: 'Should not auto rename selectors having no directional decl. (default)',
    expected: '.right .rtl .bright .ultra { display:block; }',
    input: '.right .rtl .bright .ultra { display:block; }',
    reversable: true
  },
  {
    should: 'Should not auto rename selectors having no directional decl. (greedy)',
    expected: '.right .rtl .bright .ultra { display:block; }',
    input: '.right .rtl .bright .ultra { display:block; }',
    reversable: true,
    options: { greedy: true }
  },
  {
    should: 'Should auto rename selectors having no directional decl. (autoRename:true)',
    expected: '.left .ltr .bright .ultra { display:block; }',
    input: '.right .rtl .bright .ultra { display:block; }',
    reversable: true,
    options: { autoRename: true }
  },
  {
    should: 'Should auto rename selectors having no directional decl. (autoRename:true,greedy)',
    expected: '.left .ltr .bleft .urtla { display:block; }',
    input: '.right .rtl .bright .ultra { display:block; }',
    reversable: true,
    options: { autoRename: true, greedy: true }
  },
  {
    should: 'Should not auto rename when rules are flipped via directives (autoRename:true)',
    expected: 'div.right { display:block; font-family: "Droid Sans", Tahoma, "Droid Arabic Kufi"; }',
    input: 'div.right { display:block; font-family: "Droid Sans", Tahoma/*!rtl:append:, "Droid Arabic Kufi"*/; }',
    reversable: false,
    options: { autoRename: true }
  },
  {
    should: 'Should not preserve processing directive. (default)',
    expected: 'div { left:0; }',
    input: '/*rtl:ignore*/div { left:0; }',
    reversable: false
  },
  {
    should: 'Should preserve processing directive. (clean:false)',
    expected: '/*rtl:ignore*/div { left:0; }',
    input: '/*rtl:ignore*/div { left:0; }',
    reversable: false,
    options: { clean: false }
  },
  {
    should: 'Should not process string map in url (default)',
    expected: 'div { background-image: url(ltr/left.png); right:0; }',
    input: 'div { background-image: url(ltr/left.png); left:0; }',
    reversable: true
  },
  {
    should: 'Should process urls (processUrls:true)',
    expected: 'div { background-image: url(rtl/right.png); right:0; }',
    input: 'div { background-image: url(ltr/left.png); left:0; }',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should process urls in declarations (processUrls:{decl:true})',
    expected: 'div { background-image: url(rtl/right.png); right:0; }',
    input: 'div { background-image: url(ltr/left.png); left:0; }',
    reversable: true,
    options: { processUrls: { decl: true } }
  },
  {
    should: 'Should process @import url (processUrls:true)',
    expected: 'div{display:none;} @import url("rtl/right.css");',
    input: 'div{display:none;} @import url("ltr/left.css");',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should process url in atrule (processUrls:{atrule:true})',
    expected: 'div{display:none;} @import url("rtl/right.css");',
    input: 'div{display:none;} @import url("ltr/left.css");',
    reversable: true,
    options: { processUrls: { atrule: true } }
  },
  {
    should: 'Should not process parenthesized expressions in at-rules (processUrls:{atrule:true})',
    expected: 'div{display:none;} @foo (ltr); @media screen and (ltr) { div { display: none; } }',
    input: 'div{display:none;} @foo (ltr); @media screen and (ltr) { div { display: none; } }',
    reversable: true,
    options: { processUrls: { atrule: true } }
  },
  {
    should: 'Should not process non-url functions ending in url in at-rules (processUrls:{atrule:true})',
    expected: '@foo curl(ltr); @foo my-url(ltr);',
    input: '@foo curl(ltr); @foo my-url(ltr);',
    reversable: true,
    options: { processUrls: { atrule: true } }
  },
  {
    should: 'Should process url() arguments and leading @import string only (processUrls:{atrule:true})',
    expected: '@import url("rtl/right.css") screen and (ltr); @import "rtl/right.css" supports(selector([dir="ltr"]));',
    input: '@import url("ltr/left.css") screen and (ltr); @import "ltr/left.css" supports(selector([dir="ltr"]));',
    reversable: true,
    options: { processUrls: { atrule: true } }
  },
  {
    should: 'Should process unquoted and single-quoted url() in at-rules (processUrls:{atrule:true})',
    expected: '@import url(rtl/right.css); @import url(\'rtl/right.css\');',
    input: '@import url(ltr/left.css); @import url(\'ltr/left.css\');',
    reversable: true,
    options: { processUrls: { atrule: true } }
  },
  {
    should: 'Should process url() containing a closing parenthesis in a quoted string (processUrls:{atrule:true})',
    expected: '@import url("a)/rtl/right.css");',
    input: '@import url("a)/ltr/left.css");',
    reversable: true,
    options: { processUrls: { atrule: true } }
  },
  {
    should: 'Should process @supports url() but not quoted strings (processUrls:{atrule:true})',
    expected: '@supports (background: url(rtl.png)) and (content: "left") {}',
    input: '@supports (background: url(ltr.png)) and (content: "left") {}',
    reversable: true,
    options: { processUrls: { atrule: true } }
  },
  {
    should: 'Should process url() with whitespace and quoted namespace URLs in at-rules (processUrls:{atrule:true})',
    expected: '@import url( "rtl/right.css" ); @namespace -svg "rtl/right.css"; @namespace svg "rtl";',
    input: '@import url( "ltr/left.css" ); @namespace -svg "ltr/left.css"; @namespace svg "ltr";',
    reversable: true,
    options: { processUrls: { atrule: true } }
  },
  {
    should: 'Should not process url() inside a quoted string in at-rules (processUrls:{atrule:true})',
    expected: '@import "url(rtl).css"; @supports (content: "url(ltr.png)") {}',
    input: '@import "url(ltr).css"; @supports (content: "url(ltr.png)") {}',
    reversable: true,
    options: { processUrls: { atrule: true } }
  },
  {
    should: 'Should respect word boundaries when processing @import url (processUrls:true,greedy:false)',
    expected: 'div{display:none;} @import url("ultr/bright.css");',
    input: 'div{display:none;} @import url("ultr/bright.css");',
    reversable: true,
    options: { processUrls: true, greedy: false }
  },
  {
    should: 'Should not respect word boundaries when processing @import url (processUrls:true,greedy:true)',
    expected: 'div{display:none;} @import url("urtla/bleft.css");',
    input: 'div{display:none;} @import url("ultra/bright.css");',
    reversable: true,
    options: { processUrls: true, greedy: true }
  },
  {
    should: 'Should preserve comments inside declarations',
    expected: 'div { border-radius: 40.25px 10.5px /*comment*/ 10.75px 40.3px; }',
    input: 'div { border-radius: 10.5px 40.25px /*comment*/ 40.3px 10.75px; }',
    reversable: true
  },
  {
    should: 'Should flip transform-origin when expressed in units (useCalc:true)',
    expected: 'div { transform-origin:calc(100% - 0.5rem) 0; }',
    input: 'div { transform-origin:0.5rem 0; }',
    reversable: false,
    options: { useCalc: true }
  },
  {
    should: 'Should flip background-position-x when expressed in units (useCalc:true)',
    expected: 'div { background-position-x: calc(100% - 10px); }',
    input: 'div { background-position-x: 10px; }',
    reversable: false,
    options: { useCalc: true }
  },
  {
    should: 'Should flip transform-origin when expressed in units (useCalc:true)',
    expected: 'div { transform-origin:calc(100% - 0.5rem) 2rem; }',
    input: 'div { transform-origin:0.5rem 2rem; }',
    reversable: false,
    options: { useCalc: true }
  },
  {
    should: 'Should keep the blacklist when options are set by a directive',
    expected: '.left { color: red; }',
    input: '/*rtl:options:{"blacklist":{}}*//*rtl:config:{"options":{"autoRename":true}}*/.left { color: red; }',
    reversable: false,
    options: { blacklist: { rtlcss: { config: true } } }
  },
  {
    should: 'Should keep the blacklist when config is set by a directive',
    expected: '.left { color: red; }',
    input: '/*rtl:config:{"options":{"blacklist":{}}}*//*rtl:options:{"autoRename":true}*/.left { color: red; }',
    reversable: false,
    options: { blacklist: { rtlcss: { options: true } } }
  }
]
