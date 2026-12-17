(() => {
  const button = document.querySelector('button#sound-toggle')
  if (!button) return
  const Audio = window.AudioContext || window.webkitAudioContext
  let context, volume, bellTimer, fadeTimer
  let enabled = false

  function updateButton() {
    button.setAttribute('aria-pressed', String(enabled))
    button.title = enabled ? '关闭环境音' : '开启环境音'
    button.setAttribute('aria-label', button.title)
  }

  function startBreeze() {
    context = new Audio()
    volume = context.createGain()
    volume.gain.value = 0
    volume.connect(context.destination)

    const wind = context.createBufferSource()
    wind.buffer = context.createBuffer(1, context.sampleRate * 8, context.sampleRate)
    const samples = wind.buffer.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() - 0.5) * 0.12
    wind.loop = true

    const filter = context.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 620
    filter.Q.value = -3
    const drift = context.createOscillator()
    const depth = context.createGain()
    drift.frequency.value = 0.067
    depth.gain.value = 170
    drift.connect(depth).connect(filter.frequency)
    wind.connect(filter).connect(volume)
    drift.start()
    wind.start()
  }

  function chime() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66]
    const pitch = notes[Math.floor(Math.random() * notes.length)]
    const now = context.currentTime
    for (const [ratio, peak, duration] of [[1, 0.018, 5], [2, 0.004, 2.3], [3, 0.001, 1.4]]) {
      const tone = context.createOscillator()
      const envelope = context.createGain()
      tone.frequency.value = pitch * ratio
      envelope.gain.setValueAtTime(0, now)
      envelope.gain.linearRampToValueAtTime(peak, now + 0.04)
      envelope.gain.exponentialRampToValueAtTime(0.00001, now + duration)
      tone.connect(envelope).connect(volume)
      tone.start(now)
      tone.stop(now + duration)
    }
    bellTimer = setTimeout(chime, 8500 + Math.random() * 12000)
  }

  function disable() {
    clearTimeout(bellTimer)
    clearTimeout(fadeTimer)
    button.hidden = true
    context?.close().catch(() => {})
    document.removeEventListener('visibilitychange', sync)
  }

  function sync() {
    clearTimeout(bellTimer)
    clearTimeout(fadeTimer)
    if (!context && !enabled) return
    try {
      if (!context) startBreeze()
      if (document.hidden) {
        context.suspend().catch(disable)
      } else if (enabled) {
        context.resume().catch(disable)
        volume.gain.setTargetAtTime(1, context.currentTime, 0.15)
        bellTimer = setTimeout(chime, 650)
      } else {
        volume.gain.setTargetAtTime(0, context.currentTime, 0.045)
        fadeTimer = setTimeout(() => context.suspend().catch(disable), 300)
      }
    } catch {
      disable()
    }
  }

  if (!Audio) return disable()
  updateButton()
  document.addEventListener('visibilitychange', sync)
  button.addEventListener('click', () => {
    enabled = !enabled
    updateButton()
    sync()
  })
})()
