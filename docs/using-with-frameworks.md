# Using RTLCSS with Frameworks and Build Tools

RTLCSS is a [PostCSS](https://postcss.org/) plugin, so it works with any tool that runs PostCSS. This guide shows how to add it to some popular setups.

Most projects need one of two setups:

- **RTL only**: the whole site is right-to-left. Add RTLCSS to the PostCSS plugins and every stylesheet is flipped.
- **LTR and RTL**: the site supports both directions. Build a second stylesheet (for example `app.rtl.css`) that is flipped, and load the one that matches the page language.

Install RTLCSS in your project first:

```sh
npm install --save-dev rtlcss
```

The examples below were tested with RTLCSS 4.5, Vite 8, React 19, Vue 3.5, Next.js 16, Tailwind CSS 4.3 and Laravel 13.

## Contents

- [Vite (React, Vue and others)](#vite-react-vue-and-others)
- [Next.js](#nextjs)
- [Tailwind CSS](#tailwind-css)
- [Laravel](#laravel)

## Vite (React, Vue and others)

### RTL only

Add RTLCSS to `css.postcss.plugins` in `vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // or vue from '@vitejs/plugin-vue'
import rtlcss from 'rtlcss'

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [rtlcss()]
    }
  }
})
```

This flips every stylesheet that goes through Vite, including CSS Modules and the `<style>` blocks of Vue single-file components.

> When `css.postcss` is set in `vite.config.js`, Vite does not read `postcss.config.js`. If you already have a `postcss.config.js`, add `rtlcss()` to its `plugins` array instead.

To pass [options](https://rtlcss.com/learn/usage-guide/options/), give them to `rtlcss()`, for example `rtlcss({ autoRename: true })`.

### LTR and RTL

1. Create a stylesheet next to your main one that only imports it. RTLCSS will flip this file:

   ```css
   /* src/app.rtl.css */
   @import './app.css';
   ```

2. In `vite.config.js`, run RTLCSS only on files whose name ends with `.rtl.css`, and add the new file as a build entry:

   ```js
   import { defineConfig } from 'vite'
   import rtlcss from 'rtlcss'

   // Run RTLCSS only on stylesheets whose name ends with ".rtl.css"
   const rtlOnly = () => ({
     postcssPlugin: 'rtlcss-only-rtl-files',
     prepare (result) {
       return result.opts.from?.endsWith('.rtl.css') ? rtlcss() : {}
     }
   })
   rtlOnly.postcss = true

   export default defineConfig({
     css: {
       postcss: {
         plugins: [rtlOnly()]
       }
     },
     build: {
       manifest: true,
       rolldownOptions: { // rollupOptions in Vite 7 and older
         input: {
           main: 'index.html',
           rtl: 'src/app.rtl.css'
         }
       }
     }
   })
   ```

The build now writes two stylesheets, one LTR and one RTL, and lists both in `.vite/manifest.json`. In development, link `/src/app.rtl.css` directly.

Only CSS reached through `app.rtl.css` is flipped. Styles that components import on their own, such as Vue `<style>` blocks, stay LTR with this setup.

## Next.js

Next.js reads `postcss.config.mjs` (or `postcss.config.js`) from the project root, and expects plugins as an object of names and options:

```js
// postcss.config.mjs
const config = {
  plugins: {
    rtlcss: {}
  }
}

export default config
```

Put RTLCSS [options](https://rtlcss.com/learn/usage-guide/options/) inside the object, for example `rtlcss: { autoRename: true }`. This works with both Turbopack and webpack builds, and flips global CSS and CSS Modules. Restart the dev server after changing this file.

This is the RTL only setup. Next.js builds the stylesheets for each route itself, so it has no simple way to emit a second RTL copy. For a site with both directions, use CSS logical properties (such as `margin-inline-start`) where you can, or a plugin that writes both directions into one stylesheet, such as [postcss-rtlcss](https://github.com/elchininet/postcss-rtlcss), which is built on RTLCSS.

If your project also uses Tailwind CSS, keep `rtlcss` after `@tailwindcss/postcss`:

```js
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
    rtlcss: {}
  }
}
```

## Tailwind CSS

RTLCSS needs to run after Tailwind CSS has generated its utilities.

With the Vite plugin (`@tailwindcss/vite`), add RTLCSS to `css.postcss.plugins` as in the [Vite](#vite-react-vue-and-others) section. Vite runs these plugins on the CSS that Tailwind CSS generates.

With the PostCSS plugin (`@tailwindcss/postcss`), list RTLCSS after it:

```js
// postcss.config.js
import tailwindcss from '@tailwindcss/postcss'
import rtlcss from 'rtlcss'

export default {
  plugins: [tailwindcss(), rtlcss()]
}
```

Things to know when you use the two together:

- Physical utilities are flipped: `ml-4`, `pl-3`, `left-0`, `text-left`, `float-left`, `rounded-l-lg` and `border-l-2` become their right-hand versions.
- Logical utilities such as `ms-4`, `ps-3` and `start-0` are left as they are, because they already follow the page direction.
- Don't use the `rtl:` and `ltr:` variants together with RTLCSS. RTLCSS flips them too, so `rtl:mr-8` ends up as `margin-left` on RTL pages.
- Some utilities keep their direction in a CSS variable, which RTLCSS does not change by default. `translate-x-*` and `bg-linear-to-r` are two examples. Use the [`aliases`](https://rtlcss.com/learn/usage-guide/aliases/) option to flip them:

  ```js
  rtlcss({
    aliases: {
      '--tw-translate-x': 'translate',
      '--tw-gradient-position': 'background-image'
    }
  })
  ```

  These variable names are Tailwind CSS internals and may change in a future version.

## Laravel

New Laravel projects use Vite with `laravel-vite-plugin`, and Tailwind CSS through `@tailwindcss/vite`. For a site that is RTL only, add RTLCSS to `css.postcss.plugins` as in the [Vite](#vite-react-vue-and-others) section.

For a site with both directions, for example English and Arabic:

1. Install RTLCSS:

   ```sh
   npm install --save-dev rtlcss
   ```

2. Create `resources/css/app.rtl.css`:

   ```css
   @import './app.css';
   ```

3. In `vite.config.js`, add the new file to the `input` list and run RTLCSS only on `.rtl.css` files:

   ```js
   import { defineConfig } from 'vite'
   import laravel from 'laravel-vite-plugin'
   import tailwindcss from '@tailwindcss/vite'
   import rtlcss from 'rtlcss'

   // Run RTLCSS only on stylesheets whose name ends with ".rtl.css"
   const rtlOnly = () => ({
     postcssPlugin: 'rtlcss-only-rtl-files',
     prepare (result) {
       return result.opts.from?.endsWith('.rtl.css') ? rtlcss() : {}
     }
   })
   rtlOnly.postcss = true

   export default defineConfig({
     plugins: [
       laravel({
         input: [
           'resources/css/app.css',
           'resources/css/app.rtl.css',
           'resources/js/app.js'
         ],
         refresh: true
       }),
       tailwindcss()
     ],
     css: {
       postcss: {
         plugins: [rtlOnly()]
       }
     }
   })
   ```

   Keep any other options your `vite.config.js` already has.

4. In your Blade layout, set `dir` and load the stylesheet that matches the current locale:

   ```blade
   <html lang="{{ str_replace('_', '-', app()->getLocale()) }}" dir="{{ app()->getLocale() === 'ar' ? 'rtl' : 'ltr' }}">
   <head>
       @vite([
           app()->getLocale() === 'ar' ? 'resources/css/app.rtl.css' : 'resources/css/app.css',
           'resources/js/app.js',
       ])
   </head>
   ```

Run `npm run build` (or `npm run dev`) and the Arabic pages get the flipped stylesheet.
