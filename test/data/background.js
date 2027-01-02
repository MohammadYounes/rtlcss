'use strict'

module.exports = [
  {
    should: 'Should treat 0 as 0%',
    expected: '.banner { background: 100% top url(topbanner.png) #00D repeat-y fixed; }',
    input: '.banner { background: 0 top url(topbanner.png) #00D repeat-y fixed; }',
    reversable: false
  },
  {
    should: 'Should mirror shorthand position keywords regardless of case',
    expected: '.banner { background: top left / 20px 30px no-repeat; }',
    input: '.banner { background: top Right / 20px 30px no-repeat; }',
    reversable: false
  },
  {
    should: 'Should complement percentage horizontal position',
    expected: '.banner { background: 81% top url(topbanner.png) #00D repeat-y fixed; }',
    input: '.banner { background: 19% top url(topbanner.png) #00D repeat-y fixed; }',
    reversable: true
  },
  {
    should: 'Should complement calc horizontal position',
    expected: '.banner { background: calc(100% - (19% + 2px)) top url(topbanner.png) #00D repeat-y fixed; }',
    input: '.banner { background: calc(19% + 2px) top url(topbanner.png) #00D repeat-y fixed; }',
    reversable: false
  },
  {
    should: 'Should mirror keyword horizontal position',
    expected: '.banner { background: right top url(topbanner.png) #00D repeat-y fixed; }',
    input: '.banner { background: left top url(topbanner.png) #00D repeat-y fixed; }',
    reversable: true
  },
  {
    should: 'Should mirror keyword horizontal position (with value)',
    expected: '.banner { background: #00D url(topbanner.png) no-repeat top 50% left 16px; }',
    input: '.banner { background: #00D url(topbanner.png) no-repeat top 50% right 16px; }',
    reversable: true
  },
  {
    should: 'Should mirror horizontal position expressed in length unit (one-value syntax)',
    expected: '.banner { background: right 20px top 50% url(topbanner.png) #00D repeat-y fixed; }',
    input: '.banner { background: 20px url(topbanner.png) #00D repeat-y fixed; }',
    reversable: false
  },
  {
    should: 'Should mirror horizontal position expressed in length unit (two-value syntax)',
    expected: '.banner { background: right 20px top 30px url(topbanner.png) #00D repeat-y fixed; }',
    input: '.banner { background: 20px 30px url(topbanner.png) #00D repeat-y fixed; }',
    reversable: false
  },
  {
    should: 'Should mirror horizontal position expressed in length unit (vertical keyword)',
    expected: '.banner { background: url(topbanner.png) right 20px top 50% / 30px no-repeat, url(topbanner.png) right 10px top 100%; }',
    input: '.banner { background: url(topbanner.png) 20px center / 30px no-repeat, url(topbanner.png) 10px bottom; }',
    reversable: false
  },
  {
    should: 'Should not process string map in url (default)',
    expected: '.banner { background: center top url(ltr-top-right-banner.png) #00D repeat-y fixed; }',
    input: '.banner { background: center top url(ltr-top-right-banner.png) #00D repeat-y fixed; }',
    reversable: true
  },
  {
    should: 'Should process string map in url (processUrls:true)',
    expected: '.banner { background: center top url(rtl-top-left-banner.png) #00D repeat-y fixed; }',
    input: '.banner { background: center top url(ltr-top-right-banner.png) #00D repeat-y fixed; }',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should process string map in url (processUrls:{decl:true})',
    expected: '.banner { background: center top url(rtl-top-left-banner.png) #00D repeat-y fixed; }',
    input: '.banner { background: center top url(ltr-top-right-banner.png) #00D repeat-y fixed; }',
    reversable: true,
    options: { processUrls: { decl: true } }
  },
  {
    should: 'Should not process string map in url (processUrls:{atrule:true})',
    expected: '.banner { background: center top url(ltr-top-right-banner.png) #00D repeat-y fixed; }',
    input: '.banner { background: center top url(ltr-top-right-banner.png) #00D repeat-y fixed; }',
    reversable: true,
    options: { processUrls: { atrule: true } }
  },
  {
    should: 'Should not process string map in data url (processUrls:true)',
    expected: '.banner { background: center top url(data:image/svg+xml;base64,ltr) #00D repeat-y fixed; }',
    input: '.banner { background: center top url(data:image/svg+xml;base64,ltr) #00D repeat-y fixed; }',
    reversable: true,
    options: { processUrls: true }
  },
  {
    should: 'Should not process string map in data url (processUrls:{decl:true})',
    expected: '.banner { background: center top url("data:image/jpeg;base64,something/rtl/something") #00D repeat-y fixed; }',
    input: '.banner { background: center top url("data:image/jpeg;base64,something/rtl/something") #00D repeat-y fixed; }',
    reversable: true,
    options: { processUrls: { decl: true } }
  },
  {
    should: 'Should not process string map in data url (processUrls:{decl:true},greedy:true)',
    expected: ".banner { background: center top url('data:image/png;base64,somethingltrsomething') #00D repeat-y fixed; }",
    input: ".banner { background: center top url('data:image/png;base64,somethingltrsomething') #00D repeat-y fixed; }",
    reversable: true,
    options: { processUrls: { decl: true }, greedy: true }
  },
  {
    should: 'Should not swap bright:bleft, ultra:urtla',
    expected: '.banner { background: center top url(ultra/bright.png) #00D repeat-y fixed; }',
    input: '.banner { background: center top url(ultra/bright.png) #00D repeat-y fixed; }',
    reversable: true
  },
  {
    should: 'Should swap bright:bleft, ultra:urtla (processUrls: true, greedy)',
    expected: '.banner { background: center top url(urtla/bleft.png) #00D repeat-y fixed; }',
    input: '.banner { background: center top url(ultra/bright.png) #00D repeat-y fixed; }',
    reversable: true,
    options: { processUrls: true, greedy: true }
  },
  {
    should: 'Should not flip hex colors ',
    expected: '.banner { background: #ff0; }',
    input: '.banner { background: #ff0; }',
    reversable: true
  },
  {
    should: 'Should treat 0 as 0% (url first)',
    expected: '.banner { background: url(topbanner.png) 100% top #00D repeat-y fixed; }',
    input: '.banner { background: url(topbanner.png) 0 top #00D repeat-y fixed; }',
    reversable: false
  },
  {
    should: 'Should complement calc horizontal position (url first)',
    expected: '.banner { background: url(topbanner.png) calc(100% - (19% + 2px)) top #00D repeat-y fixed; }',
    input: '.banner { background: url(topbanner.png) calc(19% + 2px) top #00D repeat-y fixed; }',
    reversable: false
  },
  {
    should: 'Should mirror position followed by a size (length units)',
    expected: '.banner { background: url(topbanner.png) right 10px top 20px / 30px 40px no-repeat; }',
    input: '.banner { background: url(topbanner.png) 10px 20px / 30px 40px no-repeat; }',
    reversable: false
  },
  {
    should: 'Should mirror position followed by a size (percentage)',
    expected: '.banner { background: url(topbanner.png) 75% 50% / 30px auto; }',
    input: '.banner { background: url(topbanner.png) 25% 50% / 30px auto; }',
    reversable: true
  },
  {
    should: 'Should treat 0 as 0% when followed by a size',
    expected: '.banner { background: url(topbanner.png) 100% 0/100% 50%; }',
    input: '.banner { background: url(topbanner.png) 0 0/100% 50%; }',
    reversable: false
  },
  {
    should: 'Should mirror one-value position followed by a size',
    expected: '.banner { background: url(topbanner.png) right 10px top 50% / 30px; }',
    input: '.banner { background: url(topbanner.png) 10px / 30px; }',
    reversable: false
  },
  {
    should: 'Should mirror position followed by a size (cover)',
    expected: '.banner { background: url(topbanner.png) right 10px top 20px / cover; }',
    input: '.banner { background: url(topbanner.png) 10px 20px / cover; }',
    reversable: false
  },
  {
    should: 'Should mirror position followed by a size (multiple layers)',
    expected: '.banner { background: url(a.png) 100% 0 / 10px 20px, url(b.png) right 5px top 6px / 7px 8px; }',
    input: '.banner { background: url(a.png) 0 0 / 10px 20px, url(b.png) 5px 6px / 7px 8px; }',
    reversable: false
  },
  {
    should: 'Should not confuse slashes inside functions with a size',
    expected: '.banner { background: rgb(0 0 0 / 50%) url(img/a.png) calc(100% - (90% / 3)) 5px / calc(100% / 3) 40px; }',
    input: '.banner { background: rgb(0 0 0 / 50%) url(img/a.png) calc(90% / 3) 5px / calc(100% / 3) 40px; }',
    reversable: false
  },
  {
    should: 'Should mirror position followed by a size when the image is a variable',
    expected: '.banner { background: var(--image) right 10px top 20px / 30px 40px; }',
    input: '.banner { background: var(--image) 10px 20px / 30px 40px; }',
    reversable: false
  },
  {
    should: 'Should not mirror ignored position followed by a size',
    expected: '.banner { background: url(topbanner.png) 10px 20px / 30px 40px; }',
    input: '.banner { background: url(topbanner.png) 10px 20px / 30px 40px/*rtl:ignore*/; }',
    reversable: false
  }
]
