function mountFoodDemo(container) {
  const meals = ['番茄牛腩面', '辣椒炒肉', '鲜虾云吞', '咖喱鸡饭', '香菇滑鸡',
    '冬菇烧卖', '酸汤水饺', '土豆焖饭', '清汤米粉', '肠粉', '海鲜粥', '豉汁排骨']
  container.classList.add('food-demo')
  container.innerHTML = `
    <button type="button" class="food-draw" aria-label="随机抽取一道菜">
      <span class="food-toy" aria-hidden="true">
        <span class="food-jar">${'<i></i>'.repeat(11)}</span>
        <span class="food-cap"><i></i></span>
        <span class="food-base"><i></i></span>
      </span>
      <span class="food-copy">
        <span>选餐演示</span>
        <strong>今天吃什么？</strong>
        <span class="food-action">抽一颗</span>
      </span>
    </button>
    <span class="food-status" role="status"></span>`

  const button = container.querySelector('button')
  const result = button.querySelector('strong')
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let previous = -1
  button.addEventListener('click', () => {
    // Skip the last choice so every click visibly changes the result.
    let pick = Math.floor(Math.random() * (meals.length - (previous >= 0 ? 1 : 0)))
    if (previous >= 0 && pick >= previous) pick++
    previous = pick
    result.textContent = meals[pick]
    container.querySelector('.food-status').textContent = '这次抽到' + meals[pick]
    button.querySelector('.food-action').textContent = '再抽一颗'
    if (motion.matches || !button.animate) return

    button.getAnimations({ subtree: true }).forEach(animation => animation.cancel())
    button.querySelectorAll('.food-jar i').forEach((ball, i) => {
      const up = 50 + Math.random() * 90
      const side = i % 2 ? 36 : -36
      ball.animate([
        { transform: 'none' },
        { transform: `translate(${side}%, -${up}%)`, offset: .32 },
        { transform: 'none', offset: .64 },
        { transform: `translateY(-${up / 4}%)`, offset: .81 },
        { transform: 'none' },
      ], { duration: 460 + Math.random() * 160, easing: 'ease-in-out' })
    })
    button.querySelector('.food-base i').animate({ transform: ['rotate(0)', 'rotate(360deg)'] },
      { duration: 480, easing: 'ease-in-out' })
    result.animate([
      { opacity: 0, transform: 'translateY(8px) scale(.85)' },
      { opacity: 1, transform: 'scale(1.08)', offset: .7 },
      { transform: 'none' },
    ], { delay: 185, duration: 310, fill: 'backwards', easing: 'ease-out' })
  })
}
