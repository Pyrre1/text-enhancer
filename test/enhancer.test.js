import { createTextEnhancer } from '../index.js'

// Test the increase() function to add right amount of pixels.
describe('Text Enhancer - increase()', () => {
  let p

  beforeEach(() => {
    document.body.innerHTML = `<p id="test">Hello</p>`
    p = document.getElementById('test')
    p.style.fontSize = '12px'
  })

  test('Text Enhancer - increase control', () => {
    const Enhancer = createTextEnhancer({
      selectors: ['#test'],
      step: 2,
      maxSize: 40
    })

    Enhancer.increaseTextSize()

    const newSize = window.getComputedStyle(p).fontSize
    expect(newSize).toBe('14px')
  })

  test('Text Enhancer - increase at max', () => {
    p.style.fontSize = '40px' // max value

    const Enhancer = createTextEnhancer({
      selectors: ['#test'],
      step: 2,
      maxSize: 40
    })

    Enhancer.increaseTextSize()

    const newSize = window.getComputedStyle(p).fontSize
    expect(newSize).toBe('40px') // not more than maxSize

  })
})

// Test the decrease() function to remove right amount of pixels.
describe('Text Enhancer - decrease()', () => {
  let p

  beforeEach(() => {
    document.body.innerHTML = `<p id="test">Hello</p>`
    p = document.getElementById('test')
    p.style.fontSize = '12px'
  })

  test('Text Enhancer - decrease control', () => {
    const Enhancer = createTextEnhancer({
      selectors: ['#test'],
      step: 2,
      minSize: 8
    })

    Enhancer.decreaseTextSize()

    const newSize = window.getComputedStyle(p).fontSize
    expect(newSize).toBe('10px')
  })

  test('Text Enhancer - decrease at min', () => {
    p.style.fontSize = '8px' // min value

    const Enhancer = createTextEnhancer({
      selectors: ['#test'],
      step: 2,
      minSize: 8
    })

    Enhancer.decreaseTextSize()

    const newSize = window.getComputedStyle(p).fontSize
    expect(newSize).toBe('8px') // not more than minSize

  })

})

// Test the decrease() function to remove right amount of pixels.
describe('Text Enhancer - min and max', () => {
  let p

  beforeEach(() => {
    document.body.innerHTML = `<p id="test">Hello</p>`
    p = document.getElementById('test')
    p.style.fontSize = '12px'
  })

  test('Text Enhancer - set text size to max', () => {
    const Enhancer = createTextEnhancer({
      selectors: ['#test'],
      step: 2,
      minSize: 8,
      maxSize: 40
    })

    Enhancer.setTextToMax()

    const newSize = window.getComputedStyle(p).fontSize
    expect(newSize).toBe('40px')
  })

  test('Text Enhancer - set text size to max after other manipulations', () => {
    const Enhancer = createTextEnhancer({
      selectors: ['#test'],
      step: 2,
      minSize: 8,
      maxSize: 40
    })

    Enhancer.decreaseTextSize()
    Enhancer.setTextToMax()

    const newSize = window.getComputedStyle(p).fontSize
    expect(newSize).toBe('40px')
  })

  test('Text Enhancer - set text size to min', () => {
    const Enhancer = createTextEnhancer({
      selectors: ['#test'],
      step: 2,
      minSize: 8,
      maxSize: 40
    })

    Enhancer.setTextToMin()

    const newSize = window.getComputedStyle(p).fontSize
    expect(newSize).toBe('8px')
  })
})

// Test the decrease() function to remove right amount of pixels.
describe('Text Enhancer - restore()', () => {
  let p

  beforeEach(() => {
    document.body.innerHTML = `<p id="test">Hello</p>`
    p = document.getElementById('test')
    p.style.fontSize = '12px'
  })
  test('Text Enhancer - restore original size', () => {
    const Enhancer = createTextEnhancer({
      selectors: ['#test'],
      step: 2,
      minSize: 8,
      maxSize: 40
    })

    Enhancer.increaseTextSize() // 12 -> 14
    Enhancer.increaseTextSize() // 14 -> 16
    Enhancer.decreaseTextSize() // 16 -> 14
    Enhancer.restoreTextSize() // back to original

    const restoredSize = window.getComputedStyle(p).fontSize
    expect(restoredSize).toBe('12px')
  })
})

// Test the increase() function to target different elements.
describe('Text Enhancer - miltiple id:s ', () => {
  let h1, p

  beforeEach(() => {
    document.body.innerHTML = `
      <h1 id="testH1">Header</h1>
      <p id="testP">Paragraph</p>`
    h1 = document.getElementById('testH1')
    p = document.getElementById('testP')
    h1.style.fontSize = '32px'
    p.style.fontSize = '12px'
  })

  test('Text Enhancer - increase text size for multiple elements', () => {
    const Enhancer = createTextEnhancer({
      selectors: ['#testH1', '#testP'],
      step: 2,
      maxSize: 40
    })

    Enhancer.increaseTextSize()

    const newH1Size = window.getComputedStyle(h1).fontSize
    const newPSize = window.getComputedStyle(p).fontSize
    expect(newH1Size).toBe('34px')
    expect(newPSize).toBe('14px')
  })
})

// Test the increase() function to target multiple selectors.
describe('Text Enhancer - target elements, class and id ', () => {
  let h1, p, div

  beforeEach(() => {
    document.body.innerHTML = `
      <h1 class="testH1">Header</h1>
      <p>Paragraph</p>
      <div id="textArea">Some text in a div</div>`
    h1 = document.getElementsByClassName('testH1')[0]
    p = document.querySelector('p')
    div = document.getElementById('textArea')
    h1.style.fontSize = '32px'
    p.style.fontSize = '12px'
    div.style.fontSize = '16px'
  })

  test('Text Enhancer - increase with multiple selectors (id, class, element)', () => {
    const Enhancer = createTextEnhancer({
      selectors: ['.testH1', 'p', '#textArea'],
      step: 2,
      maxSize: 40
    })

    Enhancer.increaseTextSize()

    expect(window.getComputedStyle(h1).fontSize).toBe('34px')
    expect(window.getComputedStyle(p).fontSize).toBe('14px')
    expect(window.getComputedStyle(div).fontSize).toBe('18px')
  })
})

describe('Text Enhancer - font styling', () => {
  let p

  beforeEach(() => {
    document.body.innerHTML = `<p id="test">Hello</p>`
    p = document.getElementById('test')
    p.style.fontSize = '14px'
  })

  test('Text Enhancer - cycle through font sets', () => {
    const Enhancer = createTextEnhancer({ selectors: ['#test'], fontCycle: ['serif', 'sans']  })
    Enhancer.cycleFontSet()
    expect(Enhancer.getCurrentFontSet()).toBe('serif')
    Enhancer.cycleFontSet()
    expect(Enhancer.getCurrentFontSet()).toBe('sans')
  })

  test('Text Enhancer - restore original font style', () => {
    const Enhancer = createTextEnhancer({ selectors: ['#test'] })
    Enhancer.cycleFontSet()
    Enhancer.restoreFontFamily()
    expect(p.style.fontFamily).toBe('')
  })
})