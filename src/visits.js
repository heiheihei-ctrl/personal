'use strict'

async function showVisits() {
  const badge = document.querySelector('.visits')
  const number = badge.querySelector('b')
  const label = badge.querySelector('span')
  const unit = badge.lastElementChild
  const key = 'yingyi-site-pv'
  const valid = n => Number.isSafeInteger(n) && n > 0
  function display(count, cached) {
    label.textContent = cached ? '上次统计' : '累计访问'
    number.textContent = count.toLocaleString('zh-CN')
    badge.title = cached ? '上次成功读取的全站访问次数' : '全站访问次数，刷新也计入'
  }
  let previous
  try { previous = Number(localStorage.getItem(key)) } catch {}
  if (valid(previous)) display(previous, true)
  const local = !/^https?:$/.test(location.protocol) ||
    /^(localhost|127\.\d+\.\d+\.\d+|0\.0\.0\.0|\[::1\])$/.test(location.hostname)
  if (local) {
    number.textContent = '本地预览'
    unit.hidden = true
    return
  }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 10000)
  try {
    const response = await fetch('https://events.vercount.one/api/v2/log', {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({url: location.origin + '/', isNewUv: false}),
      signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer'
    })
    if (!response.ok) throw new Error('Counter unavailable')
    const result = await response.json()
    const count = result.data?.site_pv
    if (result.status !== 'success' || !valid(count)) throw new Error('Invalid count')
    display(count, false)
    try { localStorage.setItem(key, String(count)) } catch {}
  } catch {
    if (!valid(previous)) {
      number.textContent = '暂不可用'
      unit.hidden = true
    }
  } finally {
    clearTimeout(timer)
  }
}
showVisits()
