# React 82 – useEffect & window resize 📐

Mini primer uporabe `useEffect` za:
- poslušanje `window.resize`
- pravilno dodajanje event listenerja
- cleanup funkcijo (preprečevanje memory leakov)

## Ključni koncepti
- `useEffect`
- `addEventListener`
- `removeEventListener`
- cleanup funkcija
- dependency array `[]`

## Zakaj je to pomembno?
Brez cleanupa lahko pride do:
- večkratnih listenerjev
- počasnega delovanja
- memory leakov

To je **realen primer iz produkcije**, ne akademska vaja.

https://codesandbox.io/p/sandbox/7f4yyc?file=%2Fsrc%2FApp.js
