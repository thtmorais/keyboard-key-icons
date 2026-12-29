import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const SVG_DIR = resolve(ROOT, 'src/svg');
const CSS_DIR = resolve(ROOT, 'src/css');
const CSS_PATH = resolve(CSS_DIR, 'keyboard-key-icons.css');
const CSS_MIN_PATH = resolve(CSS_DIR, 'keyboard-key-icons.min.css');

// Normalized upright geometric sans-serif stroke glyph library
// (cap height: y=0..14, x-height: y=4.5..14).
// 100% original parametric vector definitions.
const GLYPHS = {
    ' ': { w: 4.0 },

    // Uppercase A-Z
    A: { w: 9.2, d: 'M0.6 14L4.6 0.5L8.6 14M2.1 9.6H7.1' },
    B: { w: 8.8, d: 'M1 14V0.5H5.2C6.9 0.5 8 1.6 8 3.5C8 5.4 6.8 6.7 5.1 6.7H1M5.2 6.7C7.2 6.7 8.4 8.0 8.4 10.2C8.4 12.6 7.1 14 5.2 14H1' },
    C: { w: 8.8, d: 'M8.3 3.2C7.4 1.4 6.1 0.5 4.5 0.5C2 0.5 0.6 3.1 0.6 7.25C0.6 11.4 2 14 4.5 14C6.2 14 7.5 13 8.3 11.2' },
    Ç: { w: 8.8, d: 'M8.3 3.2C7.4 1.4 6.1 0.5 4.5 0.5C2 0.5 0.6 3.1 0.6 7.25C0.6 11.4 2 14 4.5 14C6.2 14 7.5 13 8.3 11.2M4.6 14L4.0 15.8C4.9 15.5 6.1 15.9 6.1 17.0C6.1 18.0 5.0 18.5 3.4 18.2' },
    D: { w: 9.0, d: 'M1 14V0.5H4.1C6.9 0.5 8.5 2.9 8.5 7.25C8.5 11.6 6.9 14 4.1 14H1Z' },
    E: { w: 7.8, d: 'M7.3 0.5H1V14H7.3M1 6.9H6.2' },
    F: { w: 7.4, d: 'M7 0.5H1V14M1 7H5.9' },
    G: { w: 9.2, d: 'M8.4 3.2C7.5 1.4 6.2 0.5 4.6 0.5C2 0.5 0.6 3.1 0.6 7.25C0.6 11.4 2 14 4.7 14C7.0 14 8.5 12.3 8.5 9.6V7.6H5' },
    H: { w: 8.8, d: 'M1 0.5V14M7.8 0.5V14M1 7H7.8' },
    I: { w: 4.8, d: 'M1.2 0.5H3.6M2.4 0.5V14M1.2 14H3.6' },
    J: { w: 6.8, d: 'M5.9 0.5V10.1C5.9 12.5 4.6 14 2.9 14C1.5 14 0.7 13 0.5 11.5' },
    K: { w: 8.4, d: 'M1 0.5V14M7.7 0.5L1 8.5M3.3 5.8L8 14' },
    L: { w: 7.2, d: 'M1 0.5V14H6.8' },
    M: { w: 10.6, d: 'M1 14V0.5L5.3 9.7L9.6 0.5V14' },
    N: { w: 8.8, d: 'M1 14V0.5L7.8 14V0.5' },
    O: { w: 9.4, d: 'M4.7 0.5C2 0.5 0.6 3.1 0.6 7.25C0.6 11.4 2 14 4.7 14C7.4 14 8.8 11.4 8.8 7.25C8.8 3.1 7.4 0.5 4.7 0.5Z' },
    P: { w: 8.2, d: 'M1 14V0.5H4.8C6.8 0.5 7.9 1.9 7.9 4.1C7.9 6.3 6.8 7.7 4.8 7.7H1' },
    Q: { w: 9.6, d: 'M4.7 0.5C2 0.5 0.6 3.1 0.6 7.25C0.6 11.4 2 14 4.7 14C7.4 14 8.8 11.4 8.8 7.25C8.8 3.1 7.4 0.5 4.7 0.5ZM5.7 10.6L9.1 14.3' },
    R: { w: 8.6, d: 'M1 14V0.5H4.8C6.8 0.5 7.9 1.8 7.9 4C7.9 6.1 6.7 7.4 4.7 7.4H1M4.7 7.4L8.1 14' },
    S: { w: 8.2, d: 'M7.5 2.8C6.9 1.3 5.7 0.5 4.1 0.5C2 0.5 0.8 1.9 0.8 3.8C0.8 5.8 2 6.5 4.2 7.0C6.5 7.5 7.8 8.4 7.8 10.6C7.8 12.7 6.3 14 4.1 14C2.4 14 1.1 13.1 0.5 11.5' },
    T: { w: 8.4, d: 'M0.5 0.5H7.9M4.2 0.5V14' },
    U: { w: 8.8, d: 'M1 0.5V9.2C1 12.3 2.3 14 4.4 14C6.5 14 7.8 12.3 7.8 9.2V0.5' },
    V: { w: 8.8, d: 'M0.5 0.5L4.4 14L8.3 0.5' },
    W: { w: 11.6, d: 'M0.5 0.5L3.0 14L5.8 4.2L8.6 14L11.1 0.5' },
    X: { w: 8.6, d: 'M0.6 0.5L8.0 14M8.0 0.5L0.6 14' },
    Y: { w: 8.6, d: 'M0.6 0.5L4.3 7.5L8.0 0.5M4.3 7.5V14' },
    Z: { w: 8.2, d: 'M0.8 0.5H7.6L0.7 14H7.7' },

    // Digits 0-9
    '0': { w: 8.6, d: 'M4.3 0.5C1.9 0.5 0.6 3.1 0.6 7.25C0.6 11.4 1.9 14 4.3 14C6.7 14 8.0 11.4 8.0 7.25C8.0 3.1 6.7 0.5 4.3 0.5Z' },
    '1': { w: 5.8, d: 'M0.9 3.1L3.5 0.5V14M1.0 14H5.3' },
    '2': { w: 8.0, d: 'M0.8 3.6C1.1 1.7 2.4 0.5 4.1 0.5C6.2 0.5 7.5 1.9 7.5 4C7.5 6.8 4.7 9.1 0.6 14H7.6' },
    '3': { w: 8.0, d: 'M0.9 2.7C1.6 1.3 2.8 0.5 4.2 0.5C6.2 0.5 7.5 1.9 7.5 3.8C7.5 5.7 6.2 6.9 4.1 6.9H3.1M4.1 6.9C6.3 6.9 7.7 8.3 7.7 10.4C7.7 12.6 6.2 14 4.1 14C2.5 14 1.2 13.1 0.6 11.6' },
    '4': { w: 8.8, d: 'M6.2 14V0.5L0.6 9.8H8.3' },
    '5': { w: 8.0, d: 'M7.3 0.5H1.3L0.9 6.9C1.7 6 2.8 5.5 4.0 5.5C6.3 5.5 7.7 7.3 7.7 9.7C7.7 12.4 6.2 14 3.9 14C2.3 14 1.0 13.1 0.6 11.6' },
    '6': { w: 8.2, d: 'M6.8 1.7C6.2 0.9 5.3 0.5 4.4 0.5C1.9 0.5 0.6 3.2 0.6 7.4C0.6 11.7 2.0 14 4.3 14C6.5 14 7.8 12.2 7.8 9.8C7.8 7.4 6.5 5.7 4.3 5.7C2.4 5.7 1.1 6.9 0.7 8.8' },
    '7': { w: 8.0, d: 'M0.6 0.5H7.6L2.6 14' },
    '8': { w: 8.2, d: 'M4.1 6.8C2.3 6.8 1.1 5.5 1.1 3.6C1.1 1.7 2.4 0.5 4.1 0.5C5.8 0.5 7.1 1.7 7.1 3.6C7.1 5.5 5.9 6.8 4.1 6.8ZM4.1 6.8C2.0 6.8 0.7 8.3 0.7 10.4C0.7 12.6 2.1 14 4.1 14C6.1 14 7.5 12.6 7.5 10.4C7.5 8.3 6.2 6.8 4.1 6.8Z' },
    '9': { w: 8.2, d: 'M1.4 12.8C2.0 13.6 2.9 14 3.8 14C6.3 14 7.6 11.3 7.6 7.1C7.6 2.8 6.2 0.5 3.9 0.5C1.7 0.5 0.5 2.3 0.5 4.7C0.5 7.1 1.7 8.8 3.9 8.8C5.8 8.8 7.1 7.6 7.5 5.7' },

    // Lowercase letters used in command labels (x-height: y=4.5..14)
    a: { w: 6.9, d: 'M1 6.2C1.6 5 2.6 4.5 3.8 4.5C5.5 4.5 6.3 5.5 6.3 7.5V14M6.3 8.8H3.2C1.5 8.8 0.5 9.9 0.5 11.5C0.5 13 1.5 14 3.2 14C4.7 14 5.7 13.1 6.3 11.7' },
    b: { w: 7.3, d: 'M1 0.5V14M1 7.2C1.6 5.4 2.7 4.5 4.1 4.5C5.9 4.5 6.8 6.3 6.8 9.25C6.8 12.2 5.9 14 4.1 14C2.7 14 1.6 13.1 1 11.3' },
    c: { w: 6.4, d: 'M6 6.4C5.4 5.2 4.5 4.5 3.4 4.5C1.6 4.5 0.5 6.4 0.5 9.25C0.5 12.1 1.6 14 3.4 14C4.6 14 5.4 13.3 6 12.1' },
    d: { w: 7.3, d: 'M6.3 0.5V14M6.3 7.2C5.7 5.4 4.6 4.5 3.2 4.5C1.4 4.5 0.5 6.3 0.5 9.25C0.5 12.2 1.4 14 3.2 14C4.6 14 5.7 13.1 6.3 11.3' },
    e: { w: 6.9, d: 'M0.6 9.1H6.4C6.4 6.3 5.2 4.5 3.5 4.5C1.6 4.5 0.5 6.4 0.5 9.25C0.5 12.1 1.7 14 3.7 14C4.8 14 5.7 13.5 6.2 12.5' },
    f: { w: 5.0, d: 'M4.7 0.8C4.3 0.5 3.8 0.5 3.3 0.5C2.2 0.5 1.8 1.4 1.8 3V14M0.5 5H4.4' },
    g: { w: 7.0, d: 'M6.4 4.8V13.8C6.4 16 5.2 17.2 3.3 17.2C2.1 17.2 1.3 16.7 0.8 15.8M6.4 7.2C5.7 5.4 4.6 4.5 3.3 4.5C1.5 4.5 0.5 6.3 0.5 9.2C0.5 12.1 1.5 13.8 3.3 13.8C4.6 13.8 5.7 12.9 6.4 11.2' },
    h: { w: 7.0, d: 'M1 0.5V14M1 7.6C1.6 5.5 2.7 4.5 4.1 4.5C5.6 4.5 6.3 5.6 6.3 7.8V14' },
    i: { w: 3.0, els: (sw) => `<circle cx="1.5" cy="1.3" r="${(sw * 0.62).toFixed(2)}" fill="currentColor" stroke="none"/><path d="M1.5 4.8V14"/>` },
    k: { w: 7.2, d: 'M1 0.5V14M6.6 4.8L1.2 10.2M3.1 8.3L6.8 14' },
    l: { w: 3.2, d: 'M1.4 0.5V12.5C1.4 13.5 1.9 14 2.8 14' },
    m: { w: 10.6, d: 'M1 14V4.8M1 7.4C1.5 5.4 2.3 4.5 3.4 4.5C4.7 4.5 5.3 5.5 5.3 7.6V14M5.3 7.4C5.8 5.4 6.6 4.5 7.7 4.5C9.0 4.5 9.6 5.5 9.6 7.6V14' },
    n: { w: 7.0, d: 'M1 14V4.8M1 7.6C1.6 5.5 2.7 4.5 4.1 4.5C5.6 4.5 6.3 5.6 6.3 7.8V14' },
    o: { w: 7.2, d: 'M3.6 4.5C1.7 4.5 0.5 6.4 0.5 9.25C0.5 12.1 1.7 14 3.6 14C5.5 14 6.7 12.1 6.7 9.25C6.7 6.4 5.5 4.5 3.6 4.5Z' },
    p: { w: 7.2, d: 'M1 4.8V17.2M1 7.2C1.6 5.4 2.7 4.5 4.1 4.5C5.9 4.5 6.8 6.3 6.8 9.25C6.8 12.2 5.9 14 4.1 14C2.7 14 1.6 13.1 1 11.3' },
    r: { w: 5.0, d: 'M1.1 14V4.8M1.1 8C1.6 5.7 2.8 4.5 4.2 4.5C4.5 4.5 4.7 4.6 4.9 4.7' },
    s: { w: 6.4, d: 'M5.8 6.2C5.2 5.1 4.3 4.5 3.2 4.5C1.6 4.5 0.6 5.5 0.6 7C0.6 8.4 1.6 8.9 3.4 9.3C5.2 9.7 6.0 10.3 6.0 11.7C6.0 13.1 4.9 14 3.3 14C2.0 14 1.0 13.4 0.5 12.3' },
    t: { w: 4.9, d: 'M2.1 1.4V11.8C2.1 13.3 2.7 14 3.9 14C4.2 14 4.5 13.9 4.7 13.8M0.5 4.8H4.4' },
    u: { w: 7.0, d: 'M1 4.8V10.6C1 12.9 1.9 14 3.4 14C4.8 14 5.7 13 6.3 11.2M6.3 4.8V14' },
};

// Special punctuation symbols authored standalone on a ~14x14 coordinate box.
const SPECIAL_SYMBOLS = {
    dollar: () => ({
        w: 8.6,
        d: 'M7.7 3.3C7.0 1.9 5.8 1.2 4.3 1.2C2.1 1.2 0.9 2.4 0.9 4.2C0.9 6.0 2.1 6.7 4.3 7.1C6.5 7.5 7.9 8.3 7.9 10.2C7.9 12.1 6.5 13.3 4.2 13.3C2.5 13.3 1.2 12.5 0.6 11.1M4.3 -0.4V14.8',
    }),
    plus: () => ({ w: 10.4, d: 'M5.2 1.8V12.2M0 7H10.4' }),
    'hyphen-or-minus': () => ({ w: 9.0, d: 'M0.5 7H8.5' }),
    asterisk: () => ({ w: 8.6, d: 'M4.3 1.6V10.4M0.6 3.8L8.0 8.2M8.0 3.8L0.6 8.2' }),
    slash: () => ({ w: 6.8, d: 'M6.2 0.5L0.6 14' }),
    equal: () => ({ w: 9.6, d: 'M0.5 4.8H9.1M0.5 9.2H9.1' }),
    percent: () => ({
        w: 11.0,
        els: `<path d="M9.4 1.1L1.6 13.3"/><circle cx="2.6" cy="2.9" r="2.0"/><circle cx="8.4" cy="11.5" r="2.0"/>`,
    }),
    'double-quotes': () => ({
        w: 6.8,
        els: `<path d="M2.2 0.8C1.2 1.8 0.9 3.0 1.2 4.6M5.8 0.8C4.8 1.8 4.5 3.0 4.8 4.6"/>`,
    }),
    'single-quotes': () => ({
        w: 2.6,
        d: 'M1.8 0.8C0.9 1.8 0.7 3.0 1.0 4.6',
    }),
    'number-sign': () => ({
        w: 10.6,
        d: 'M3.9 1L2.2 13.4M8.4 1L6.7 13.4M0.6 4.7H10.2M0.2 9.7H9.8',
    }),
    at: () => ({
        w: 12.6,
        d: 'M8.8 6.8C8.8 5.2 7.8 4 6.3 4C4.7 4 3.6 5.4 3.6 7.2C3.6 9 4.6 10.2 6.2 10.2C7.6 10.2 8.6 9.1 8.8 7.5V6.8ZM8.8 6.8V8.8C8.8 9.9 9.4 10.6 10.3 10.6C11.6 10.6 12.2 9.2 12.2 7.1C12.2 3.3 9.8 0.7 6.4 0.7C3.0 0.7 0.5 3.4 0.5 7.2C0.5 11.1 3.0 13.7 6.6 13.7C8.0 13.7 9.2 13.3 10.3 12.6',
    }),
    ampersand: () => ({
        w: 10.6,
        d: 'M9.8 13.6L2.5 5.4C1.8 4.5 1.6 3.7 1.6 2.9C1.6 1.4 2.7 0.4 4.2 0.4C5.7 0.4 6.9 1.5 6.9 3C6.9 4.3 6.1 5.2 4.4 6.3L2.6 7.5C1.2 8.4 0.5 9.5 0.5 11C0.5 12.8 1.9 14.1 3.9 14.1C6.2 14.1 8.0 12.5 9.4 9.2',
    }),
    underscore: () => ({ w: 10.2, d: 'M0.5 13H9.7' }),
    'paren-left': () => ({ w: 5.0, d: 'M4.2 0.4C1.7 2.6 0.8 5 0.8 7.3C0.8 9.6 1.7 12 4.2 14.2' }),
    'paren-right': () => ({ w: 5.0, d: 'M0.8 0.4C3.3 2.6 4.2 5 4.2 7.3C4.2 9.6 3.3 12 0.8 14.2' }),
    comma: (sw) => ({
        w: 3.6,
        els: `<circle cx="1.8" cy="9.6" r="${(sw * 0.62).toFixed(2)}" fill="currentColor" stroke="none"/><path d="M2.1 10.2C1.9 12 1.2 13.3 0.3 14"/>`,
    }),
    period: (sw) => ({
        w: 3.6,
        els: `<circle cx="1.8" cy="12.2" r="${(sw * 0.72).toFixed(2)}" fill="currentColor" stroke="none"/>`,
    }),
    semicolon: (sw) => ({
        w: 3.6,
        els: `<circle cx="1.8" cy="4.4" r="${(sw * 0.60).toFixed(2)}" fill="currentColor" stroke="none"/><circle cx="1.8" cy="9.8" r="${(sw * 0.60).toFixed(2)}" fill="currentColor" stroke="none"/><path d="M2.1 10.4C1.9 12.1 1.2 13.3 0.3 14"/>`,
    }),
    colon: (sw) => ({
        w: 3.6,
        els: `<circle cx="1.8" cy="4.4" r="${(sw * 0.66).toFixed(2)}" fill="currentColor" stroke="none"/><circle cx="1.8" cy="10.8" r="${(sw * 0.66).toFixed(2)}" fill="currentColor" stroke="none"/>`,
    }),
    question: (sw) => ({
        w: 8.2,
        els: `<path d="M0.9 3.7C1.3 1.7 2.6 0.5 4.3 0.5C6.3 0.5 7.6 1.9 7.6 3.9C7.6 5.9 6.2 6.8 5.0 7.7C4.2 8.2 4.0 8.9 4.0 10"/><circle cx="4.0" cy="13.2" r="${(sw * 0.64).toFixed(2)}" fill="currentColor" stroke="none"/>`,
    }),
    exclamation: (sw) => ({
        w: 3.4,
        els: `<path d="M1.7 0.6V9.6"/><circle cx="1.7" cy="13.1" r="${(sw * 0.66).toFixed(2)}" fill="currentColor" stroke="none"/>`,
    }),
    backslash: () => ({ w: 6.8, d: 'M0.6 0.5L6.2 14' }),
    bar: () => ({ w: 2.2, d: 'M1.1 0.2V14.4' }),
    'brace-left': () => ({
        w: 6.2,
        d: 'M5.4 0.5C3.9 0.5 3.1 1.4 3.1 3V5.1C3.1 6.5 2.2 7.2 0.8 7.2C2.2 7.2 3.1 7.9 3.1 9.3V11.4C3.1 13 3.9 13.9 5.4 13.9',
    }),
    'brace-right': () => ({
        w: 6.2,
        d: 'M0.8 0.5C2.3 0.5 3.1 1.4 3.1 3V5.1C3.1 6.5 4.0 7.2 5.4 7.2C4.0 7.2 3.1 7.9 3.1 9.3V11.4C3.1 13 2.3 13.9 0.8 13.9',
    }),
    less: () => ({ w: 8.4, d: 'M7.6 2.0L0.8 7.0L7.6 12.0' }),
    greater: () => ({ w: 8.4, d: 'M0.8 2.0L7.6 7.0L0.8 12.0' }),
    'bracket-left': () => ({ w: 5.0, d: 'M4.4 0.6H1.0V13.8H4.4' }),
    'bracket-right': () => ({ w: 5.0, d: 'M0.6 0.6H4.0V13.8H0.6' }),
    grave: () => ({ w: 4.4, d: 'M0.8 1.2L3.6 4.4' }),
    circumflex: () => ({ w: 8.4, d: 'M0.6 6.8L4.2 1.4L7.8 6.8' }),
    tilde: () => ({ w: 10.6, d: 'M0.5 8.1C1.7 5.2 3.6 5.2 5.3 7.1C7.0 9.0 8.9 9.0 10.1 6.1' }),
};

// Authentic 212-Keyboard-inspired 3D top-left-lit raised keycap geometry (H = 36).
const H = 36;
// Inner white top face: x in [4.6, w - 5.2], y in [2.6, 29.8].
function faceCenterX(w) {
    return (4.6 + (w - 5.2)) / 2;
}

function fmt(n) {
    return Number(n.toFixed(2)).toString();
}

function keycapFrame(w) {
    // Solid L-shaped 3D right + bottom bevel wall matching the outer rx=5.5 shell
    // and hugging the inner rx=2.6 raised top face.
    // Exact outer top-right arc start at x = w - 4.2 -> y = 6.5 - sqrt(5.5^2 - 2.3^2) ≈ 1.50
    // Exact outer bottom-left arc point at 135 deg -> (2.61, 33.39)
    // Exact inner top-right arc point at -45 deg -> (w - 5.96, 3.36)
    // Exact inner bottom-left arc point at 135 deg -> (5.36, 29.04)
    const bevel = `M${fmt(w - 5.96)} 3.36L${fmt(w - 4.2)} 1.5A5.5 5.5 0 0 1 ${fmt(w - 1)} 6.5V29.5A5.5 5.5 0 0 1 ${fmt(w - 6.5)} 35H6.5A5.5 5.5 0 0 1 2.61 33.39L5.36 29.04A2.6 2.6 0 0 0 7.2 29.8H${fmt(w - 7.8)}A2.6 2.6 0 0 0 ${fmt(w - 5.2)} 27.2V5.2A2.6 2.6 0 0 0 ${fmt(w - 5.96)} 3.36Z`;
    return `<path d="${bevel}" fill="currentColor"/><rect x="1" y="1" width="${w - 2}" height="34" rx="5.5" stroke="currentColor" stroke-width="1.4"/><rect x="4.6" y="2.6" width="${fmt(w - 9.8)}" height="27.2" rx="2.6" stroke="currentColor" stroke-width="1.15"/>`;
}

// Render text anchored by baseline (y=14 in normalized glyph coords) near the lower-center of the face.
function renderTextGroup(
    text,
    { w, targetH = 11.2, gap = 1.65, sw = 1.45, cx = faceCenterX(w), baselineY = 25.6, maxW = w - 14.5 },
) {
    const chars = [...text];
    const items = chars.map((ch) => {
        const g = GLYPHS[ch];
        if (!g) throw new Error(`Missing glyph: ${ch}`);
        return g;
    });
    const rawTotalW = items.reduce((sum, g) => sum + g.w, 0) + Math.max(0, chars.length - 1) * gap;
    let scale = targetH / 14;
    if (rawTotalW * scale > maxW) {
        scale = maxW / rawTotalW;
    }
    const drawW = rawTotalW * scale;
    const x0 = cx - drawW / 2;
    const y0 = baselineY - 14 * scale;

    let cursor = 0;
    const inner = items
        .map((g) => {
            const tx = cursor;
            cursor += g.w + gap;
            if (!g.d && !g.els) return '';
            const content = g.els ? g.els(sw / scale) : `<path d="${g.d}"/>`;
            return tx === 0 ? content : `<g transform="translate(${fmt(tx)},0)">${content}</g>`;
        })
        .join('');

    const localSw = fmt(sw / scale);
    return `<g transform="translate(${fmt(x0)},${fmt(y0)}) scale(${fmt(scale)})" stroke="currentColor" stroke-width="${localSw}" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
}

// Render two-line stacked label inside the lower-middle of the inner keycap face.
function renderStackedText(lines, { w, targetH = 6.2, lineGap = 2.0, gap = 1.25, sw = 1.05, bottomBaselineY = 26.2, maxW = w - 13.5 }) {
    const cx = faceCenterX(w);
    return lines
        .map((line, i) => {
            const fromBottom = lines.length - 1 - i;
            const baselineY = bottomBaselineY - fromBottom * (targetH + lineGap);
            return renderTextGroup(line, { w, targetH, gap, sw, cx, baselineY, maxW });
        })
        .join('');
}

function renderSymbolGroup(
    symbolFn,
    { w, targetH = 10.8, sw = 1.48, cx = faceCenterX(w), baselineY = 25.4, maxW = w - 14, verticalAlign = 'cap' },
) {
    let scale = targetH / 14;
    const sym = symbolFn(sw / scale);
    if (sym.w * scale > maxW) {
        scale = maxW / sym.w;
    }
    const drawW = sym.w * scale;
    const x0 = cx - drawW / 2;

    // Position relative to the lower-middle baseline, matching 212-Keyboard punctuation heights.
    let y0;
    if (verticalAlign === 'quote') {
        // High quote marks sitting cleanly in the upper-middle of the white face.
        y0 = 14.8;
    } else if (verticalAlign === 'grave') {
        y0 = 14.5;
    } else if (verticalAlign === 'circumflex') {
        y0 = 14.5;
    } else if (verticalAlign === 'underscore') {
        y0 = 26.2 - 13 * scale;
    } else if (verticalAlign === 'period') {
        y0 = 25.8 - 12.2 * scale;
    } else if (verticalAlign === 'comma') {
        y0 = 25.8 - 12.5 * scale;
    } else if (verticalAlign === 'asterisk') {
        y0 = 21.8 - 6 * scale;
    } else {
        y0 = baselineY - 14 * scale;
    }

    const finalSym = symbolFn(sw / scale);
    const content = finalSym.els ? finalSym.els : `<path d="${finalSym.d}"/>`;
    return `<g transform="translate(${fmt(x0)},${fmt(y0)}) scale(${fmt(scale)})" stroke="currentColor" stroke-width="${fmt(sw / scale)}" stroke-linecap="round" stroke-linejoin="round">${content}</g>`;
}

function makeSvg(w, body, h = H) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none">${keycapFrame(w)}${body}</svg>`;
    return formatSvg(svg);
}

function makeCustomSvg(w, h, content) {
    return formatSvg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none">${content}</svg>`);
}

function formatSvg(svg) {
    const lines = [];
    let depth = 0;
    const tags = svg.match(/<[^>]+>/g) || [];

    for (const tag of tags) {
        if (/^<\//.test(tag)) {
            depth = Math.max(0, depth - 1);
        }

        lines.push(`${'    '.repeat(depth)}${tag}`);

        if (
            /^<[^!/]/.test(tag)
            && !tag.endsWith('/>')
            && !/^<\//.test(tag)
        ) {
            depth++;
        }
    }

    return `${lines.join('\n')}\n`;
}

// Command keys matching 212-Keyboard labels, proportions, and lower-center placement.
const COMMAND_BUILDERS = {
    enter: () => {
        const w = 50;
        return { w, svg: makeSvg(w, renderTextGroup('Enter', { w, targetH: 6.4, gap: 1.35, sw: 0.96, baselineY: 26.0, maxW: 33 })) };
    },
    'enter-iso': () => {
        const w = 36;
        const h = 48;
        // Classic inverted-L ISO/ABNT2 Enter keycap (top-left-lit 3D style matching our keycap system).
        const outer = 'M5.5 1H30.5A4.5 4.5 0 0 1 35 5.5V42.5A4.5 4.5 0 0 1 30.5 47H13A4.5 4.5 0 0 1 8.5 42.5V27A3.5 3.5 0 0 0 5 23.5H4.5A3.5 3.5 0 0 1 1 20V5.5A4.5 4.5 0 0 1 5.5 1Z';
        const inner = 'M7 2.6H28.4A2.4 2.4 0 0 1 30.8 5V39.4A2.4 2.4 0 0 1 28.4 41.8H14.5A2.4 2.4 0 0 1 12.1 39.4V22.8A3.2 3.2 0 0 0 8.9 19.6H7A2.4 2.4 0 0 1 4.6 17.2V5A2.4 2.4 0 0 1 7 2.6Z';
        const rightBottomBevel = 'M30.1 3.3L32.3 1.38A4.5 4.5 0 0 1 35 5.5V42.5A4.5 4.5 0 0 1 30.5 47H13A4.5 4.5 0 0 1 9.82 45.68L12.8 41.1A2.4 2.4 0 0 0 14.5 41.8H28.4A2.4 2.4 0 0 0 30.8 39.4V5A2.4 2.4 0 0 0 30.1 3.3Z';
        const notchBevel = 'M5.3 18.9L2.03 22.47A3.5 3.5 0 0 0 4.5 23.5H5A3.5 3.5 0 0 1 8.5 27L12.1 22.8A3.2 3.2 0 0 0 8.9 19.6H7A2.4 2.4 0 0 1 5.3 18.9Z';
        const frame = `<path d="${rightBottomBevel}" fill="currentColor"/><path d="${notchBevel}" fill="currentColor"/><path d="${outer}" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><path d="${inner}" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round"/>`;
        const label = renderTextGroup('Enter', { w, targetH: 4.9, gap: 0.95, sw: 0.8, cx: 13.9, baselineY: 13.7, maxW: 13.8 });
        const arrow = '<path d="M28.2 9.1V12.1H23.9" stroke="currentColor" stroke-width="0.92" stroke-linecap="round" stroke-linejoin="round"/><path d="M21.9 12.1L24.4 10.45V13.75Z" fill="currentColor"/>';
        return { w, h, svg: makeCustomSvg(w, h, frame + label + arrow) };
    },
    alt: () => {
        const w = 34;
        return { w, svg: makeSvg(w, renderTextGroup('Alt', { w, targetH: 6.4, gap: 1.3, sw: 0.96, baselineY: 26.0, maxW: 19.5 })) };
    },
    ctrl: () => {
        const w = 38;
        return { w, svg: makeSvg(w, renderTextGroup('Ctrl', { w, targetH: 6.4, gap: 1.3, sw: 0.96, baselineY: 26.0, maxW: 23.5 })) };
    },
    fn: () => {
        const w = 34;
        return { w, svg: makeSvg(w, renderTextGroup('Fn', { w, targetH: 6.4, gap: 1.3, sw: 0.96, baselineY: 26.0, maxW: 19.5 })) };
    },
    tab: () => {
        const w = 50;
        return { w, svg: makeSvg(w, renderTextGroup('Tab', { w, targetH: 6.4, gap: 1.35, sw: 0.96, baselineY: 26.0, maxW: 32 })) };
    },
    'caps-lock': () => {
        const w = 50;
        return { w, svg: makeSvg(w, renderTextGroup('Caps Lock', { w, targetH: 5.7, gap: 1.15, sw: 0.86, baselineY: 26.0, maxW: 37.5 })) };
    },
    shift: () => {
        const w = 70;
        return { w, svg: makeSvg(w, renderTextGroup('Shift', { w, targetH: 6.4, gap: 1.4, sw: 0.96, baselineY: 26.0, maxW: 52 })) };
    },
    backspace: () => {
        const w = 70;
        return { w, svg: makeSvg(w, renderTextGroup('Backspace', { w, targetH: 6.2, gap: 1.25, sw: 0.94, baselineY: 26.0, maxW: 55 })) };
    },
    insert: () => {
        const w = 50;
        return { w, svg: makeSvg(w, renderTextGroup('Insert', { w, targetH: 6.4, gap: 1.3, sw: 0.96, baselineY: 26.0, maxW: 35.5 })) };
    },
    home: () => {
        const w = 34;
        return { w, svg: makeSvg(w, renderTextGroup('Home', { w, targetH: 5.9, gap: 1.1, sw: 0.88, baselineY: 26.0, maxW: 21.8 })) };
    },
    delete: () => {
        const w = 50;
        return { w, svg: makeSvg(w, renderTextGroup('Delete', { w, targetH: 6.4, gap: 1.3, sw: 0.96, baselineY: 26.0, maxW: 35.5 })) };
    },
    end: () => {
        const w = 34;
        return { w, svg: makeSvg(w, renderTextGroup('End', { w, targetH: 6.4, gap: 1.3, sw: 0.96, baselineY: 26.0, maxW: 20.5 })) };
    },
    esc: () => {
        const w = 34;
        return { w, svg: makeSvg(w, renderTextGroup('Esc', { w, targetH: 6.4, gap: 1.3, sw: 0.96, baselineY: 26.0, maxW: 20.5 })) };
    },
    command: () => {
        const w = 70;
        return { w, svg: makeSvg(w, renderTextGroup('Command', { w, targetH: 6.2, gap: 1.3, sw: 0.94, baselineY: 26.0, maxW: 55 })) };
    },
    option: () => {
        const w = 50;
        return { w, svg: makeSvg(w, renderTextGroup('Option', { w, targetH: 6.4, gap: 1.3, sw: 0.96, baselineY: 26.0, maxW: 35.5 })) };
    },
    'num-lock': () => {
        const w = 38;
        return { w, svg: makeSvg(w, renderStackedText(['Num', 'Lock'], { w, targetH: 5.8, lineGap: 2.2, gap: 1.25, sw: 0.88, bottomBaselineY: 26.2, maxW: 24 })) };
    },
    'arrow-up': () => {
        const w = 34;
        const cx = faceCenterX(w);
        const body = `<path d="M${fmt(cx)} 25.8V20.6" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/><path d="M${fmt(cx)} 18.8L${fmt(cx - 2.1)} 21.8H${fmt(cx + 2.1)}Z" fill="currentColor"/>`;
        return { w, svg: makeSvg(w, body) };
    },
    'arrow-down': () => {
        const w = 34;
        const cx = faceCenterX(w);
        const body = `<path d="M${fmt(cx)} 18.8V24.0" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/><path d="M${fmt(cx)} 25.8L${fmt(cx - 2.1)} 22.8H${fmt(cx + 2.1)}Z" fill="currentColor"/>`;
        return { w, svg: makeSvg(w, body) };
    },
    'arrow-left': () => {
        const w = 34;
        const cx = faceCenterX(w);
        const body = `<path d="M${fmt(cx + 3.5)} 23.2H${fmt(cx - 1.7)}" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/><path d="M${fmt(cx - 3.5)} 23.2L${fmt(cx - 0.5)} 21.1V25.3Z" fill="currentColor"/>`;
        return { w, svg: makeSvg(w, body) };
    },
    'arrow-right': () => {
        const w = 34;
        const cx = faceCenterX(w);
        const body = `<path d="M${fmt(cx - 3.5)} 23.2H${fmt(cx + 1.7)}" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/><path d="M${fmt(cx + 3.5)} 23.2L${fmt(cx + 0.5)} 21.1V25.3Z" fill="currentColor"/>`;
        return { w, svg: makeSvg(w, body) };
    },
    'page-up': () => {
        const w = 34;
        return { w, svg: makeSvg(w, renderTextGroup('PgUp', { w, targetH: 5.9, gap: 1.1, sw: 0.88, baselineY: 24.4, maxW: 21.8 })) };
    },
    'page-down': () => {
        const w = 34;
        return { w, svg: makeSvg(w, renderTextGroup('PgDn', { w, targetH: 5.9, gap: 1.1, sw: 0.88, baselineY: 24.4, maxW: 21.8 })) };
    },
    space: () => {
        const w = 108;
        return { w, svg: makeSvg(w, renderTextGroup('Space', { w, targetH: 6.4, gap: 1.4, sw: 0.96, baselineY: 26.0, maxW: 80 })) };
    },
    'print-screen': () => {
        const w = 38;
        return { w, svg: makeSvg(w, renderStackedText(['Print', 'Screen'], { w, targetH: 5.5, lineGap: 2.2, gap: 1.1, sw: 0.84, bottomBaselineY: 26.2, maxW: 25 })) };
    },
    windows: () => {
        const w = 34;
        // Classic perspective 4-pane Windows logo centered inside the white face.
        const body = `<g fill="currentColor"><path d="M8.8 11.4L15.7 10.45V15.55H8.8Z"/><path d="M16.85 10.3L24.5 9.25V15.55H16.85Z"/><path d="M8.8 16.7H15.7V21.75L8.8 20.8Z"/><path d="M16.85 16.7H24.5V22.95L16.85 21.9Z"/></g>`;
        return { w, svg: makeSvg(w, body) };
    },
};

function buildAllIcons() {
    const groups = [];

    // 1. Alphabetic Keys (A-Z, Ç)
    const alpha = [];
    for (let code = 65; code <= 90; code++) {
        const ch = String.fromCharCode(code);
        const name = ch.toLowerCase();
        const w = 34;
        alpha.push({
            name,
            w,
            svg: makeSvg(w, renderTextGroup(ch, { w, targetH: 11.2, sw: 1.5, baselineY: 25.6, maxW: 19 })),
        });
    }
    alpha.push({
        name: 'c-cedilla',
        w: 34,
        svg: makeSvg(34, renderTextGroup('Ç', { w: 34, targetH: 10.6, sw: 1.5, baselineY: 23.6, maxW: 19 })),
    });
    groups.push({ slug: 'alphabetic', title: 'Alphabetic Keys (A-Z, Ç)', items: alpha });

    // 2. Number Keys (0-9)
    const nums = [];
    for (let d = 0; d <= 9; d++) {
        const name = String(d);
        const w = 34;
        nums.push({
            name,
            w,
            svg: makeSvg(w, renderTextGroup(name, { w, targetH: 11.2, sw: 1.5, baselineY: 25.6, maxW: 19 })),
        });
    }
    groups.push({ slug: 'numbers', title: 'Number Keys (0-9)', items: nums });

    // 3. Command Keys (26)
    const commandOrder = [
        'enter', 'enter-iso', 'alt', 'ctrl', 'fn', 'tab',
        'caps-lock', 'shift', 'backspace', 'insert', 'home',
        'delete', 'end', 'esc', 'command', 'option',
        'num-lock', 'arrow-up', 'arrow-down', 'arrow-left', 'arrow-right',
        'page-up', 'page-down', 'space', 'print-screen', 'windows',
    ];
    const commands = commandOrder.map((name) => {
        const built = COMMAND_BUILDERS[name]();
        return { name, w: built.w, h: built.h, svg: built.svg };
    });
    groups.push({ slug: 'commands', title: 'Command Keys', items: commands });

    // 4. Special Keys (32)
    const specialOrder = [
        ['dollar', 'cap'],
        ['plus', 'cap'],
        ['hyphen-or-minus', 'cap'],
        ['asterisk', 'asterisk'],
        ['slash', 'cap'],
        ['equal', 'cap'],
        ['percent', 'cap'],
        ['double-quotes', 'quote'],
        ['single-quotes', 'quote'],
        ['number-sign', 'cap'],
        ['at', 'cap'],
        ['ampersand', 'cap'],
        ['underscore', 'underscore'],
        ['paren-left', 'cap'],
        ['paren-right', 'cap'],
        ['comma', 'comma'],
        ['period', 'period'],
        ['semicolon', 'cap'],
        ['colon', 'cap'],
        ['question', 'cap'],
        ['exclamation', 'cap'],
        ['backslash', 'cap'],
        ['bar', 'cap'],
        ['brace-left', 'cap'],
        ['brace-right', 'cap'],
        ['less', 'cap'],
        ['greater', 'cap'],
        ['bracket-left', 'cap'],
        ['bracket-right', 'cap'],
        ['grave', 'grave'],
        ['circumflex', 'circumflex'],
        ['tilde', 'cap'],
    ];
    const specials = specialOrder.map(([name, verticalAlign]) => {
        const w = 34;
        const svg = makeSvg(
            w,
            renderSymbolGroup(SPECIAL_SYMBOLS[name], { w, targetH: 10.8, sw: 1.48, baselineY: 25.4, maxW: 19, verticalAlign }),
        );
        return { name, w, svg };
    });
    specials.push({ name: 'blank', w: 34, svg: makeSvg(34, '') });
    groups.push({ slug: 'special', title: 'Special Keys', items: specials });

    // 5. Function Keys (F1-F12)
    const funcs = [];
    for (let i = 1; i <= 12; i++) {
        const name = `f${i}`;
        const label = `F${i}`;
        const w = 34;
        const isThree = i >= 10;
        funcs.push({
            name,
            w,
            svg: makeSvg(
                w,
                renderTextGroup(label, {
                    w,
                    targetH: isThree ? 6.4 : 6.8,
                    gap: isThree ? 1.25 : 1.45,
                    sw: isThree ? 0.92 : 0.98,
                    baselineY: 26.0,
                    maxW: 20.5,
                }),
            ),
        });
    }
    groups.push({ slug: 'functions', title: 'Function Keys', items: funcs });

    return groups;
}

function encodeSvgDataUri(svg) {
    const compact = svg
        .replace(/currentColor/g, '#000')
        .replace(/"/g, "'")
        .replace(/\s+/g, ' ')
        .replace(/>\s+</g, '><')
        .trim();
    const encoded = compact
        .replace(/%/g, '%25')
        .replace(/#/g, '%23')
        .replace(/</g, '%3C')
        .replace(/>/g, '%3E');
    return `url("data:image/svg+xml,${encoded}")`;
}

function buildCss(groups, minify = false) {
    const base = `
[class^="key-"],
[class*=" key-"] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    max-width: 100%;
    font-style: normal;
    font-weight: normal;
    font-size: 3.5em;
    line-height: 1;
    vertical-align: middle;
}

kbd[class^="key-"],
kbd[class*=" key-"] {
    padding: 0;
    color: inherit;
    background-color: transparent;
    border-radius: 0;
    box-shadow: none;
}

[class^="key-"]::before,
[class*=" key-"]::before {
    content: "";
    display: inline-block;
    width: calc(var(--key-ratio, 1) * 0.72em);
    max-width: 100%;
    height: 0.72em;
    background-color: currentColor;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    -webkit-mask-size: contain;
    mask-size: contain;
    -webkit-mask-image: var(--key-icon);
    mask-image: var(--key-icon);
}`.trim();

    const sizeEntries = [
        ['key-xxs', '2em'],
        ['key-xs', '2.5em'],
        ['key-sm', '3em'],
        ['key-lg', '4em'],
        ['key-xl', '4.5em'],
        ['key-xxl', '5em'],
        ['key-1x', '1em'],
        ['key-2x', '2em'],
        ['key-3x', '3em'],
        ['key-4x', '4em'],
        ['key-5x', '5em'],
        ['key-6x', '6em'],
        ['key-7x', '7em'],
        ['key-8x', '8em'],
        ['key-9x', '9em'],
        ['key-10x', '10em'],
        ['key-11x', '11em'],
        ['key-12x', '12em'],
    ];

    const sizesPretty = sizeEntries.map(([cls, val]) => `.${cls} {\n    font-size: ${val};\n}`).join('\n\n');

    const sectionsPretty = groups
        .map(({ title, items }) => {
            const rules = items
                .map(({ name, w, h, svg }) => {
                    const ratio = w / (h ?? H);
                    const ratioLine = ratio !== 1 ? `\n    --key-ratio: ${fmt(ratio)};` : '';
                    return `.key-${name} {${ratioLine}\n    --key-icon: ${encodeSvgDataUri(svg)};\n}`;
                })
                .join('\n\n');
            return `/* ${title} */\n\n${rules}`;
        })
        .join('\n\n');

    const fullPretty = `${base}\n\n/* Sizes */\n\n${sizesPretty}\n\n${sectionsPretty}\n`;
    if (!minify) return fullPretty;

    const strings = [];
    const placeholder = fullPretty.replace(/"(?:\\.|[^"\\])*"/g, (m) => {
        const idx = strings.push(m) - 1;
        return `__STR_${idx}__`;
    });
    const minified = placeholder
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\s+/g, ' ')
        .replace(/\s*([{};:,>])\s*/g, '$1')
        .replace(/;}/g, '}')
        .trim()
        .replace(/__STR_(\d+)__/g, (_, i) => strings[Number(i)]);
    return `${minified}\n`;
}

rmSync(SVG_DIR, { recursive: true, force: true });
mkdirSync(SVG_DIR, { recursive: true });

const groups = buildAllIcons();
let totalCount = 0;
for (const group of groups) {
    for (const item of group.items) {
        writeFileSync(resolve(SVG_DIR, `key-${item.name}.svg`), item.svg, 'utf8');
        totalCount++;
    }
}

mkdirSync(CSS_DIR, { recursive: true });
writeFileSync(CSS_PATH, buildCss(groups, false), 'utf8');
writeFileSync(CSS_MIN_PATH, buildCss(groups, true), 'utf8');

const cssFiles = [CSS_PATH, CSS_MIN_PATH];
for (const group of groups) {
    const groupPath = resolve(CSS_DIR, `keyboard-key-icons-${group.slug}.css`);
    const groupMinPath = resolve(CSS_DIR, `keyboard-key-icons-${group.slug}.min.css`);
    writeFileSync(groupPath, buildCss([group], false), 'utf8');
    writeFileSync(groupMinPath, buildCss([group], true), 'utf8');
    cssFiles.push(groupPath, groupMinPath);
}

const written = readdirSync(SVG_DIR).filter((f) => f.endsWith('.svg')).length;
console.log(`Generated ${written} SVG files (expected ${totalCount}) in src/svg/`);
console.log(`Generated ${cssFiles.length} CSS files in src/css/ (2 full + ${groups.length * 2} per-category):`);
for (const file of cssFiles) {
    console.log(`  - ${file}`);
}
