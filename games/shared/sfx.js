/**
 * 恐龙数学冒险岛 · 答题音效
 * ------------------------------------------------------------
 * 答对：两声上行清脆提示音；答错：两声下行低沉提示音。
 * 纯 Web Audio 合成，无音频文件；右上角 .music-toggle 控制开关。
 * 状态存 localStorage，四个游戏共用。
 */
(function () {
  var KEY = 'dino-island-sfx-on'
  var on = true
  try { on = localStorage.getItem(KEY) !== '0' } catch (e) {}

  var ctx = null
  var master = null
  var btn = null

  function ensure() {
    if (!ctx) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return false
      ctx = new AudioCtx()
      master = ctx.createGain()
      master.gain.value = 0.6
      master.connect(ctx.destination)
    }
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume()
    return true
  }

  function tone(freq, delay, duration, type, volume) {
    var t = ctx.currentTime + delay
    var osc = ctx.createOscillator()
    var gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, t)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(volume, t + 0.015)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    osc.connect(gain)
    gain.connect(master)
    osc.start(t)
    osc.stop(t + duration + 0.02)
  }

  function correct() {
    if (!on || !ensure()) return
    tone(659.25, 0, 0.12, 'sine', 0.22)
    tone(987.77, 0.09, 0.16, 'sine', 0.18)
  }

  function wrong() {
    if (!on || !ensure()) return
    tone(196.00, 0, 0.16, 'square', 0.10)
    tone(146.83, 0.10, 0.18, 'square', 0.08)
  }

  function paint() {
    if (!btn) return
    btn.textContent = on ? '🔊' : '🔇'
    var label = on ? '关闭音效' : '开启音效'
    btn.setAttribute('aria-label', label)
    btn.setAttribute('title', label)
  }

  function save() {
    try { localStorage.setItem(KEY, on ? '1' : '0') } catch (e) {}
  }

  function bind() {
    btn = document.querySelector('.music-toggle')
    if (!btn) return
    paint()
    btn.addEventListener('click', function (e) {
      e.preventDefault()
      e.stopPropagation()
      on = !on
      save()
      paint()
    })
  }

  // 游戏脚本在点击事件里直接调用 window.DinoSFX.correct() / wrong()
  window.DinoSFX = {
    correct: correct,
    wrong: wrong,
    isOn: function () { return on }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind)
  } else {
    bind()
  }
})()
