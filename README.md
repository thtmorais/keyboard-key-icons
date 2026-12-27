<div align="center">
  <h1>Keyboard Key Icons</h1>
  <p>A simple, lightweight CSS &amp; SVG icon library for displaying keyboard keys.</p>
  <p>
    No external font files required &mdash; 100% original vector SVGs under the MIT License.
  </p>
  <p>
    <a href="https://www.npmjs.com/package/keyboard-key-icons"><img src="https://img.shields.io/npm/v/keyboard-key-icons?label=npm&logo=npm&color=cb3837" alt="npm version" /></a>
    <a href="https://www.npmjs.com/package/keyboard-key-icons"><img src="https://img.shields.io/npm/dm/keyboard-key-icons?label=downloads&logo=npm&color=cb3837" alt="npm downloads" /></a>
    <a href="https://github.com/thtmorais/keyboard-key-icons/releases"><img src="https://img.shields.io/github/v/release/thtmorais/keyboard-key-icons?logo=github&sort=semver" alt="latest release" /></a>
    <a href="LICENSE.md"><img src="https://img.shields.io/github/license/thtmorais/keyboard-key-icons" alt="MIT license" /></a>
    <a href="https://github.com/thtmorais/keyboard-key-icons/stargazers"><img src="https://img.shields.io/github/stars/thtmorais/keyboard-key-icons?logo=github" alt="GitHub stars" /></a>
    <a href="https://github.com/thtmorais/keyboard-key-icons/forks"><img src="https://img.shields.io/github/forks/thtmorais/keyboard-key-icons?logo=github" alt="GitHub forks" /></a>
  </p>
  <p>
    <a href="https://thtmorais.github.io/keyboard-key-icons/"><strong>Live Demo &amp; Documentation &rarr;</strong></a>
  </p>
</div>

## Features

- 106 original SVG keyboard key icons
- Full bundle and modular per-category stylesheets (alphabetic, numbers, commands, special, functions)
- Pure CSS with `mask-image`; no external font files
- Compatible with `<kbd>`, `<i>`, and `<span>`
- Relative and literal sizing utilities
- Support for dynamic CSS colors through `currentColor`
- MIT licensed
- Zero JavaScript and zero runtime dependencies

## Getting Started

To use Keyboard Key Icons in your project, install the package via [npm](https://docs.npmjs.com/about-npm):

```bash
npm install keyboard-key-icons
```

### Stylesheets

Include either `src/css/keyboard-key-icons.min.css` (recommended for production) or `src/css/keyboard-key-icons.css`. No font files need to be copied or served.

When using a package-aware bundler, import the stylesheet from your application entry point:

```js
import 'keyboard-key-icons/src/css/keyboard-key-icons.min.css';
```

You can also load the stylesheet directly from a CDN:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/keyboard-key-icons/src/css/keyboard-key-icons.min.css"
/>
```

#### Modular bundles (by category)

Each category stylesheet is self-contained (includes the base rules, `<kbd>` reset, and all sizing classes) and can be used alone or combined with others to keep your bundle smaller:

<table width="100%">
  <tr>
    <th align="left" width="25%">Category</th>
    <th align="center" width="25%">Icons</th>
    <th align="left" width="25%">Stylesheet</th>
    <th align="left" width="25%">Package export</th>
  </tr>
  <tr>
    <td align="left" width="25%">All icons</td>
    <td align="center" width="25%">106</td>
    <td align="left" width="25%"><code>src/css/keyboard-key-icons.min.css</code></td>
    <td align="left" width="25%"><code>keyboard-key-icons</code></td>
  </tr>
  <tr>
    <td align="left" width="25%">Alphabetic (A–Z, Ç)</td>
    <td align="center" width="25%">27</td>
    <td align="left" width="25%"><code>src/css/keyboard-key-icons-alphabetic.min.css</code></td>
    <td align="left" width="25%"><code>keyboard-key-icons/alphabetic</code></td>
  </tr>
  <tr>
    <td align="left" width="25%">Numbers (0–9)</td>
    <td align="center" width="25%">10</td>
    <td align="left" width="25%"><code>src/css/keyboard-key-icons-numbers.min.css</code></td>
    <td align="left" width="25%"><code>keyboard-key-icons/numbers</code></td>
  </tr>
  <tr>
    <td align="left" width="25%">Commands</td>
    <td align="center" width="25%">25</td>
    <td align="left" width="25%"><code>src/css/keyboard-key-icons-commands.min.css</code></td>
    <td align="left" width="25%"><code>keyboard-key-icons/commands</code></td>
  </tr>
  <tr>
    <td align="left" width="25%">Special</td>
    <td align="center" width="25%">32</td>
    <td align="left" width="25%"><code>src/css/keyboard-key-icons-special.min.css</code></td>
    <td align="left" width="25%"><code>keyboard-key-icons/special</code></td>
  </tr>
  <tr>
    <td align="left" width="25%">Functions (F1–F12)</td>
    <td align="center" width="25%">12</td>
    <td align="left" width="25%"><code>src/css/keyboard-key-icons-functions.min.css</code></td>
    <td align="left" width="25%"><code>keyboard-key-icons/functions</code></td>
  </tr>
</table>

Non-minified `.css` counterparts are available alongside every `.min.css` file.

Example with a bundler (importing only numbers and function keys):

```js
import 'keyboard-key-icons/numbers';
import 'keyboard-key-icons/functions';
```

Example from a CDN:

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/keyboard-key-icons/src/css/keyboard-key-icons-numbers.min.css"
/>
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/keyboard-key-icons/src/css/keyboard-key-icons-functions.min.css"
/>
```

### Standalone SVGs

All 106 original SVG icons are also available directly in `src/svg/` (for example, `src/svg/key-a.svg`). Using the SVGs as external image files works anywhere that images are supported. Inline the SVG markup when you need to apply `currentColor` directly.

## Basic Usage

To use an icon, add a semantic `<kbd>` element with the class corresponding to the key you want to display. (You can also use `<i>` or `<span>` identically.) For example, to display the "A" key:

<p>
  <img src="src/svg/key-a.svg" alt=".key-a" height="44" />
</p>

```html
<kbd class="key-a"></kbd>
```

### Sizing

You can change the size of the icons by adding the appropriate class to the `<kbd>` (or `<i>`) element. For example, to use a larger size, you can add the `.key-lg` class:

#### Relative size guide:

Example:

```html
<kbd class="key-a key-lg"></kbd>
```

<table width="100%">
  <tr>
    <th align="center" width="16.67%"><code>.key-xxs</code></th>
    <th align="center" width="16.67%"><code>.key-xs</code></th>
    <th align="center" width="16.67%"><code>.key-sm</code></th>
    <th align="center" width="16.67%"><code>.key-lg</code></th>
    <th align="center" width="16.67%"><code>.key-xl</code></th>
    <th align="center" width="16.67%"><code>.key-xxl</code></th>
  </tr>
  <tr>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-xxs" height="23" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-xs" height="29" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-sm" height="35" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-lg" height="46" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-xl" height="52" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-xxl" height="58" /></td>
  </tr>
</table>

#### Literal size guide:

Example:

```html
<kbd class="key-a key-3x"></kbd>
```

<table width="100%">
  <tr>
    <th align="center" width="16.67%"><code>.key-1x</code></th>
    <th align="center" width="16.67%"><code>.key-2x</code></th>
    <th align="center" width="16.67%"><code>.key-3x</code></th>
    <th align="center" width="16.67%"><code>.key-4x</code></th>
    <th align="center" width="16.67%"><code>.key-5x</code></th>
    <th align="center" width="16.67%"><code>.key-6x</code></th>
  </tr>
  <tr>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-1x" height="12" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-2x" height="23" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-3x" height="35" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-4x" height="46" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-5x" height="58" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-6x" height="69" /></td>
  </tr>
</table>

<table width="100%">
  <tr>
    <th align="center" width="16.67%"><code>.key-7x</code></th>
    <th align="center" width="16.67%"><code>.key-8x</code></th>
    <th align="center" width="16.67%"><code>.key-9x</code></th>
    <th align="center" width="16.67%"><code>.key-10x</code></th>
    <th align="center" width="16.67%"><code>.key-11x</code></th>
    <th align="center" width="16.67%"><code>.key-12x</code></th>
  </tr>
  <tr>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-7x" height="81" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-8x" height="92" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-9x" height="104" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-10x" height="115" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-11x" height="127" /></td>
    <td align="center" width="16.67%"><img src="src/svg/key-b.svg" alt=".key-b .key-12x" height="138" /></td>
  </tr>
</table>

### Coloring

You can change the color of the icons by applying a `text-*` (Bootstrap classes) class or any CSS `color` property to the element:

```html
<kbd class="key-c key-3x text-danger"></kbd>
<kbd class="key-c key-3x text-warning"></kbd>
<kbd class="key-c key-3x text-primary"></kbd>
```

<table width="100%">
  <tr>
    <th align="center" width="33.33%"><code>.text-danger</code></th>
    <th align="center" width="33.33%"><code>.text-warning</code></th>
    <th align="center" width="33.33%"><code>.text-primary</code></th>
  </tr>
  <tr>
    <td align="center" width="33.33%"><img src="src/svg/key-c.svg" alt=".key-c .key-3x .text-danger" height="35" /></td>
    <td align="center" width="33.33%"><img src="src/svg/key-c.svg" alt=".key-c .key-3x .text-warning" height="35" /></td>
    <td align="center" width="33.33%"><img src="src/svg/key-c.svg" alt=".key-c .key-3x .text-primary" height="35" /></td>
  </tr>
</table>

> **Note:** Dynamic CSS `color` / Bootstrap `text-*` tinting works automatically in HTML via `currentColor` and `mask-image`. GitHub Markdown strips inline CSS colors, so see the colored previews live on the [GitHub Pages demo](https://thtmorais.github.io/keyboard-key-icons/).

## Available Icons

### Alphabetic Keys (A-Z, Ç)

<table width="100%">
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-a.svg" alt=".key-a" height="44" /><br />
      <code>.key-a</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-b.svg" alt=".key-b" height="44" /><br />
      <code>.key-b</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-c.svg" alt=".key-c" height="44" /><br />
      <code>.key-c</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-d.svg" alt=".key-d" height="44" /><br />
      <code>.key-d</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-e.svg" alt=".key-e" height="44" /><br />
      <code>.key-e</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-f.svg" alt=".key-f" height="44" /><br />
      <code>.key-f</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-g.svg" alt=".key-g" height="44" /><br />
      <code>.key-g</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-h.svg" alt=".key-h" height="44" /><br />
      <code>.key-h</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-i.svg" alt=".key-i" height="44" /><br />
      <code>.key-i</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-j.svg" alt=".key-j" height="44" /><br />
      <code>.key-j</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-k.svg" alt=".key-k" height="44" /><br />
      <code>.key-k</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-l.svg" alt=".key-l" height="44" /><br />
      <code>.key-l</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-m.svg" alt=".key-m" height="44" /><br />
      <code>.key-m</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-n.svg" alt=".key-n" height="44" /><br />
      <code>.key-n</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-o.svg" alt=".key-o" height="44" /><br />
      <code>.key-o</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-p.svg" alt=".key-p" height="44" /><br />
      <code>.key-p</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-q.svg" alt=".key-q" height="44" /><br />
      <code>.key-q</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-r.svg" alt=".key-r" height="44" /><br />
      <code>.key-r</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-s.svg" alt=".key-s" height="44" /><br />
      <code>.key-s</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-t.svg" alt=".key-t" height="44" /><br />
      <code>.key-t</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-u.svg" alt=".key-u" height="44" /><br />
      <code>.key-u</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-v.svg" alt=".key-v" height="44" /><br />
      <code>.key-v</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-w.svg" alt=".key-w" height="44" /><br />
      <code>.key-w</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-x.svg" alt=".key-x" height="44" /><br />
      <code>.key-x</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-y.svg" alt=".key-y" height="44" /><br />
      <code>.key-y</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-z.svg" alt=".key-z" height="44" /><br />
      <code>.key-z</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-c-cedilla.svg" alt=".key-c-cedilla" height="44" /><br />
      <code>.key-c-cedilla</code>
    </td>
    <td width="20%"></td>
    <td width="20%"></td>
    <td width="20%"></td>
  </tr>
</table>

### Number Keys (0-9)

<table width="100%">
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-0.svg" alt=".key-0" height="44" /><br />
      <code>.key-0</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-1.svg" alt=".key-1" height="44" /><br />
      <code>.key-1</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-2.svg" alt=".key-2" height="44" /><br />
      <code>.key-2</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-3.svg" alt=".key-3" height="44" /><br />
      <code>.key-3</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-4.svg" alt=".key-4" height="44" /><br />
      <code>.key-4</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-5.svg" alt=".key-5" height="44" /><br />
      <code>.key-5</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-6.svg" alt=".key-6" height="44" /><br />
      <code>.key-6</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-7.svg" alt=".key-7" height="44" /><br />
      <code>.key-7</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-8.svg" alt=".key-8" height="44" /><br />
      <code>.key-8</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-9.svg" alt=".key-9" height="44" /><br />
      <code>.key-9</code>
    </td>
  </tr>
</table>

### Command Keys

<table width="100%">
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-enter.svg" alt=".key-enter" height="44" /><br />
      <code>.key-enter</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-alt.svg" alt=".key-alt" height="44" /><br />
      <code>.key-alt</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-ctrl.svg" alt=".key-ctrl" height="44" /><br />
      <code>.key-ctrl</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-fn.svg" alt=".key-fn" height="44" /><br />
      <code>.key-fn</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-tab.svg" alt=".key-tab" height="44" /><br />
      <code>.key-tab</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-caps-lock.svg" alt=".key-caps-lock" height="44" /><br />
      <code>.key-caps-lock</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-shift.svg" alt=".key-shift" height="44" /><br />
      <code>.key-shift</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-backspace.svg" alt=".key-backspace" height="44" /><br />
      <code>.key-backspace</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-insert.svg" alt=".key-insert" height="44" /><br />
      <code>.key-insert</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-home.svg" alt=".key-home" height="44" /><br />
      <code>.key-home</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-delete.svg" alt=".key-delete" height="44" /><br />
      <code>.key-delete</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-end.svg" alt=".key-end" height="44" /><br />
      <code>.key-end</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-esc.svg" alt=".key-esc" height="44" /><br />
      <code>.key-esc</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-command.svg" alt=".key-command" height="44" /><br />
      <code>.key-command</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-option.svg" alt=".key-option" height="44" /><br />
      <code>.key-option</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-num-lock.svg" alt=".key-num-lock" height="44" /><br />
      <code>.key-num-lock</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-arrow-up.svg" alt=".key-arrow-up" height="44" /><br />
      <code>.key-arrow-up</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-arrow-down.svg" alt=".key-arrow-down" height="44" /><br />
      <code>.key-arrow-down</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-arrow-left.svg" alt=".key-arrow-left" height="44" /><br />
      <code>.key-arrow-left</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-arrow-right.svg" alt=".key-arrow-right" height="44" /><br />
      <code>.key-arrow-right</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-page-up.svg" alt=".key-page-up" height="44" /><br />
      <code>.key-page-up</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-page-down.svg" alt=".key-page-down" height="44" /><br />
      <code>.key-page-down</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-space.svg" alt=".key-space" height="44" /><br />
      <code>.key-space</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-print-screen.svg" alt=".key-print-screen" height="44" /><br />
      <code>.key-print-screen</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-windows.svg" alt=".key-windows" height="44" /><br />
      <code>.key-windows</code>
    </td>
  </tr>
</table>

### Special Keys

<table width="100%">
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-dollar.svg" alt=".key-dollar" height="44" /><br />
      <code>.key-dollar</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-plus.svg" alt=".key-plus" height="44" /><br />
      <code>.key-plus</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-hyphen-or-minus.svg" alt=".key-hyphen-or-minus" height="44" /><br />
      <code>.key-hyphen-or-minus</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-asterisk.svg" alt=".key-asterisk" height="44" /><br />
      <code>.key-asterisk</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-slash.svg" alt=".key-slash" height="44" /><br />
      <code>.key-slash</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-equal.svg" alt=".key-equal" height="44" /><br />
      <code>.key-equal</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-percent.svg" alt=".key-percent" height="44" /><br />
      <code>.key-percent</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-double-quotes.svg" alt=".key-double-quotes" height="44" /><br />
      <code>.key-double-quotes</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-single-quotes.svg" alt=".key-single-quotes" height="44" /><br />
      <code>.key-single-quotes</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-number-sign.svg" alt=".key-number-sign" height="44" /><br />
      <code>.key-number-sign</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-at.svg" alt=".key-at" height="44" /><br />
      <code>.key-at</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-ampersand.svg" alt=".key-ampersand" height="44" /><br />
      <code>.key-ampersand</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-underscore.svg" alt=".key-underscore" height="44" /><br />
      <code>.key-underscore</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-paren-left.svg" alt=".key-paren-left" height="44" /><br />
      <code>.key-paren-left</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-paren-right.svg" alt=".key-paren-right" height="44" /><br />
      <code>.key-paren-right</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-comma.svg" alt=".key-comma" height="44" /><br />
      <code>.key-comma</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-period.svg" alt=".key-period" height="44" /><br />
      <code>.key-period</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-semicolon.svg" alt=".key-semicolon" height="44" /><br />
      <code>.key-semicolon</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-colon.svg" alt=".key-colon" height="44" /><br />
      <code>.key-colon</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-question.svg" alt=".key-question" height="44" /><br />
      <code>.key-question</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-exclamation.svg" alt=".key-exclamation" height="44" /><br />
      <code>.key-exclamation</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-backslash.svg" alt=".key-backslash" height="44" /><br />
      <code>.key-backslash</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-bar.svg" alt=".key-bar" height="44" /><br />
      <code>.key-bar</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-brace-left.svg" alt=".key-brace-left" height="44" /><br />
      <code>.key-brace-left</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-brace-right.svg" alt=".key-brace-right" height="44" /><br />
      <code>.key-brace-right</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-less.svg" alt=".key-less" height="44" /><br />
      <code>.key-less</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-greater.svg" alt=".key-greater" height="44" /><br />
      <code>.key-greater</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-bracket-left.svg" alt=".key-bracket-left" height="44" /><br />
      <code>.key-bracket-left</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-bracket-right.svg" alt=".key-bracket-right" height="44" /><br />
      <code>.key-bracket-right</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-grave.svg" alt=".key-grave" height="44" /><br />
      <code>.key-grave</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-circumflex.svg" alt=".key-circumflex" height="44" /><br />
      <code>.key-circumflex</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-tilde.svg" alt=".key-tilde" height="44" /><br />
      <code>.key-tilde</code>
    </td>
    <td width="20%"></td>
    <td width="20%"></td>
    <td width="20%"></td>
  </tr>
</table>

### Function Keys

<table width="100%">
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-f1.svg" alt=".key-f1" height="44" /><br />
      <code>.key-f1</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-f2.svg" alt=".key-f2" height="44" /><br />
      <code>.key-f2</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-f3.svg" alt=".key-f3" height="44" /><br />
      <code>.key-f3</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-f4.svg" alt=".key-f4" height="44" /><br />
      <code>.key-f4</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-f5.svg" alt=".key-f5" height="44" /><br />
      <code>.key-f5</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-f6.svg" alt=".key-f6" height="44" /><br />
      <code>.key-f6</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-f7.svg" alt=".key-f7" height="44" /><br />
      <code>.key-f7</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-f8.svg" alt=".key-f8" height="44" /><br />
      <code>.key-f8</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-f9.svg" alt=".key-f9" height="44" /><br />
      <code>.key-f9</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-f10.svg" alt=".key-f10" height="44" /><br />
      <code>.key-f10</code>
    </td>
  </tr>
  <tr>
    <td align="center" width="20%">
      <img src="src/svg/key-f11.svg" alt=".key-f11" height="44" /><br />
      <code>.key-f11</code>
    </td>
    <td align="center" width="20%">
      <img src="src/svg/key-f12.svg" alt=".key-f12" height="44" /><br />
      <code>.key-f12</code>
    </td>
    <td width="20%"></td>
    <td width="20%"></td>
    <td width="20%"></td>
  </tr>
</table>

## Changelog

Release history and notable changes are documented in [CHANGELOG.md](CHANGELOG.md).

## Contributing

Contributions are welcome. Before submitting a change, read [CONTRIBUTING.md](CONTRIBUTING.md) and register the change in [CHANGELOG.md](CHANGELOG.md).

## License

This project is licensed under the **MIT License**. See the [LICENSE.md](LICENSE.md) file for details.

Copyright (c) 2024 Matheus Evangelista Morais.

---

### Keywords

`keyboard`, `keys`, `icons`, `icon-library`, `css-icons`, `svg`, `svg-icons`, `kbd`, `css`, `html`, `frontend`, `keyboard-shortcuts`, `hotkeys`, `ui`, `lightweight`, `bootstrap`, `key-bindings`, `shortcut-icons`, `hotkey-icons`
