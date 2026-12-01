<!-- HeroCursorLine.vue -->
<template>
  <canvas ref="canvas" class="cursor-line" aria-hidden="true" />
</template>

<script setup>
const props = defineProps({
  thickness: { type: Number, default: 5 },   // core line width in px (2-10)
  life: { type: Number, default: 800 }       // ms before the line fades out
})

// Core color along the line: white tip -> lavender -> #6366F1 -> violet
const STOPS = [[0, [255, 255, 255]], [0.12, [165, 180, 252]], [0.4, [99, 102, 241]], [1, [139, 92, 246]]]

const canvas = ref(null)
let cleanup

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const el = canvas.value
  const host = el.parentElement
  const ctx = el.getContext('2d')
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const trail = []
  let W, H, raf = 0

  const coreAt = (a) => {
    for (let i = 1; i < STOPS.length; i++) {
      if (a <= STOPS[i][0]) {
        const p = STOPS[i - 1], q = STOPS[i], f = (a - p[0]) / (q[0] - p[0])
        return [0, 1, 2].map((k) => Math.round(p[1][k] + (q[1][k] - p[1][k]) * f)).join(',')
      }
    }
    return '139,92,246'
  }
  // Glow shifts from indigo to violet along the tail
  const glowAt = (a) => `${Math.round(99 + 40 * a)},${Math.round(102 - 10 * a)},${Math.round(241 + 5 * a)}`

  const resize = () => {
    const r = host.getBoundingClientRect()
    W = r.width; H = r.height
    el.width = W * dpr; el.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  const frame = (now) => {
    ctx.clearRect(0, 0, W, H)
    while (trail.length && now - trail[0].t > props.life) trail.shift()

    if (trail.length > 1) {
      const T = props.thickness
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1], b = trail[i]
        const age = (now - b.t) / props.life, k = Math.max(0, 1 - age), w = Math.pow(k, 1.5), g = glowAt(age)
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y)
        ctx.strokeStyle = `rgba(${g},${0.14 * w})`; ctx.lineWidth = T * 4 * w + 2; ctx.stroke()           // wide glow
        ctx.strokeStyle = `rgba(${g},${0.38 * w})`; ctx.lineWidth = T * 3 * w + 1; ctx.stroke()           // mid glow
        ctx.strokeStyle = `rgba(${coreAt(age)},${Math.min(1, 1.15 * w)})`; ctx.lineWidth = T * w + 0.8; ctx.stroke() // core
      }
    }

    // Keep looping only while there is something to draw
    raf = trail.length ? requestAnimationFrame(frame) : 0
  }

  const onMove = (e) => {
    const r = host.getBoundingClientRect()
    trail.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() })
    if (trail.length > 220) trail.shift()
    if (!raf) raf = requestAnimationFrame(frame)
  }

  host.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('resize', resize)
  resize()

  cleanup = () => {
    cancelAnimationFrame(raf)
    host.removeEventListener('pointermove', onMove)
    window.removeEventListener('resize', resize)
  }
})

onBeforeUnmount(() => cleanup && cleanup())
</script>

<style scoped>
.cursor-line {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}
</style>