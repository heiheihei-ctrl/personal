function mountFoldDemo(container) {
  container.classList.add('fold-demo')
  container.innerHTML = `
    <label>
      <span class="fold-head">折盒演示 <span class="fold-value"></span></span>
      <span class="fold-stage" aria-hidden="true">
        <span class="fold-net">
          <span class="fold-face fold-left"></span>
          <span class="fold-face fold-right"><span class="fold-face fold-back"></span></span>
          <span class="fold-face fold-top"></span>
          <span class="fold-face fold-bottom"></span>
          <span class="fold-face fold-front"><span>NO.01</span></span>
        </span>
      </span>
      <span class="fold-control">
        展开
        <input type="range" aria-label="折盒进度" min="0" max="100" value="92">
        成盒
      </span>
    </label>`

  const slider = container.querySelector('input')
  const value = container.querySelector('.fold-value')
  function render() {
    const progress = slider.valueAsNumber / 100
    value.textContent = slider.value + '%'
    slider.setAttribute('aria-valuetext', value.textContent)
    container.style.setProperty('--fold', progress)
  }
  slider.addEventListener('input', render)
  render()
}
