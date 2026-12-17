'use strict'

// Reuse the original site's public counter. Only a hosted page load records a visit.
async function showVisits() {
  const badge = document.querySelector('.visits')
  const local = !/^https?:$/.test(location.protocol) ||
    /^(localhost|127\.\d+\.\d+\.\d+|0\.0\.0\.0|\[::1\])$/.test(location.hostname)
  const read = async action => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 5500)
    try {
      const response = await fetch(`https://abacus.jasoncameron.dev/${action}/yy-studio/site-visits`, {
        signal: controller.signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer'
      })
      if (!response.ok) return null
      const {value} = await response.json()
      return Number.isSafeInteger(value) && value >= 0 ? value : null
    } catch {
      return null
    } finally {
      clearTimeout(timer)
    }
  }

  // A failed hit may already have been counted. Only retry with a read.
  const count = (local ? null : await read('hit')) ?? await read('get')
  if (count === null) return
  const formatted = count.toLocaleString('zh-CN')
  badge.querySelector('b').textContent = formatted
  badge.title = `本站累计访问 ${formatted} 次`
  badge.hidden = false
}
showVisits()
