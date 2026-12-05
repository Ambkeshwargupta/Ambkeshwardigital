export const MOTION = Object.freeze({
  duration: Object.freeze({
    instant: 0.01,
    quick: 0.22,
    base: 0.45,
    preloaderDraw: 0.62,
    preloaderExit: 0.43,
    menu: 0.65,
    modal: 0.5,
    heroLine: 0.9,
    section: 0.9,
    heading: 1.05,
    reveal: 1.15,
    ruleDraw: 1.15,
    scroll: 1.12,
    goldSweep: 8,
    silkDrift: 9,
    silkFold: 7,
    scrollIndicator: 3.8,
    long: 0.65
  }),
  scroll: Object.freeze({ marquee: 0.65, gallery: 1.15, curtain: 0.72 }),
  stagger: Object.freeze({ tight: 0.07, base: 0.13, loose: 0.18 })
});

export const EASE = Object.freeze({
  inOut: 'power2.inOut',
  out: 'power3.out',
  css: 'cubic-bezier(.76,0,.24,1)',
  curtain: [0.76, 0, 0.24, 1],
  modal: [0.22, 0.7, 0.2, 1],
  elastic: 'elastic.out(1,.45)',
  standard: 'ease',
  soft: 'cubic-bezier(.2,.7,.2,1)',
  smooth: 'ease-in-out'
});
