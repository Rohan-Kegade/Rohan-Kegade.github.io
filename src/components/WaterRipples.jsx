import { useEffect, useRef } from 'react'
import styles from './WaterRipples.module.css'

// The page sits on a tiled floor under a thin layer of water, lit from the top-left corner.
// A gentle wave rolls in from a random edge of the screen, one at a time: the next waits
// until the last has died away.
// Clicking drops a stone in; clicking and dragging stirs the water. The wave motion is
// simulated on a coarse grid on the CPU, and a WebGL shader turns it into refracted floor
// tiles, caustics and glints of the light.

const CELL = 5            // css px per simulation cell
const DAMPING = 0.985     // how quickly waves die out (closer to 1 = longer)
const STEP_MS = 1000 / 60 // fixed simulation step, so waves move at the same speed on any screen
const MAX_DPR = 1.5       // cap render resolution for performance
const MAX_PIXELS = 2.4e6  // and the total pixels drawn, so very large screens stay smooth
const PAD = 16            // extra cells past every screen edge, where edge waves are born
const WAVE_EVERY = [1500, 4000] // pause once the water is calm before the next wave (min, max)
const WAVE_WIDTH = [300, 800]   // length of the stretch of edge a wave comes from, css px
const WAVE_STRENGTH = 0.16      // height of an edge wave, per stamp along its front (a click is 2.2)

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uH;   // water height, one texel per simulation cell
uniform vec2 uRes;      // canvas size in device px
uniform float uDpr;
uniform vec2 uTexel;    // size of one cell in uv
uniform vec2 uGrid;     // simulation size in cells, including the off-screen border
out vec4 outColor;

const float TILE   = 76.0;   // floor tile size, css px
const float DEPTH  = 42.0;   // how far the floor appears to shift through a slope
const float SLOPE  = 2.6;    // steepness of the surface for a given height difference
const vec3  LIGHT  = vec3(-80.0, -80.0, 520.0);  // top-left corner, above the water
const vec3  LIGHT_COL = vec3(0.55, 1.0, 0.85);   // tinted toward the site accent

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  vec2 p  = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;  // css px, y down
  vec2 uv = (p / ${CELL.toFixed(1)} + ${PAD.toFixed(1)} + 0.5) / uGrid; // skip the off-screen border

  float h  = texture(uH, uv).r;
  float hl = texture(uH, uv - vec2(uTexel.x, 0.0)).r;
  float hr = texture(uH, uv + vec2(uTexel.x, 0.0)).r;
  float hu = texture(uH, uv - vec2(0.0, uTexel.y)).r;
  float hd = texture(uH, uv + vec2(0.0, uTexel.y)).r;
  vec3 n = normalize(vec3((hl - hr) * SLOPE, (hu - hd) * SLOPE, 1.0));
  float lap = hl + hr + hu + hd - 4.0 * h;

  // Floor seen through the water, bent by the slope of the surface
  vec2 fp = p + n.xy * DEPTH;
  vec2 t  = fp / TILE;
  vec2 f  = abs(fract(t) - 0.5);
  float grout = smoothstep(0.465, 0.49, max(f.x, f.y));
  float shade = 0.8 + 0.4 * hash(floor(t));

  // Light pooling from the corner, fading across the floor
  float d = length(fp - LIGHT.xy);
  float fall = 1.0 / (1.0 + pow(d / 620.0, 2.0));
  vec3 tileCol = vec3(0.030, 0.052, 0.050) * shade;
  vec3 floorCol = mix(tileCol, vec3(0.006, 0.008, 0.008), grout) * (0.35 + 2.2 * fall);

  // Caustics: wave crests focus the light into bright bands on the floor
  float caustic = clamp(-lap * 3.5, 0.0, 1.0) * (0.15 + fall);

  // Glints: the light reflecting off slopes that face it
  vec3 L = normalize(LIGHT - vec3(p, 0.0));
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(n, H), 0.0), 140.0) * (0.4 + fall);

  vec3 col = floorCol + caustic * LIGHT_COL * 0.35 + spec * vec3(0.8, 1.0, 0.95) * 0.9;
  outColor = vec4(col, 1.0);
}`

function compile(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
  return s
}

export default function WaterRipples() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return // no WebGL2: leave the plain background

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // ── GL setup ────────────────────────────────────────────────────────
    let prog
    try {
      prog = gl.createProgram()
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT))
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG))
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog))
    } catch (err) {
      console.warn('WaterRipples disabled:', err)
      return
    }
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)

    const uRes = gl.getUniformLocation(prog, 'uRes')
    const uDpr = gl.getUniformLocation(prog, 'uDpr')
    const uTexel = gl.getUniformLocation(prog, 'uTexel')
    const uGrid = gl.getUniformLocation(prog, 'uGrid')
    gl.uniform1i(gl.getUniformLocation(prog, 'uH'), 0)

    // ── Simulation state ────────────────────────────────────────────────
    let cols = 0
    let rows = 0
    let cur = null  // heights now
    let prev = null // heights one step ago

    const resize = () => {
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      // Render scale: the screen's pixel ratio, capped, and lowered further on very large
      // screens so the pixel count stays bounded (the water is soft, so this isn't visible)
      const scale = Math.min(window.devicePixelRatio || 1, MAX_DPR, Math.sqrt(MAX_PIXELS / (w * h)))
      canvas.width = Math.round(w * scale)
      canvas.height = Math.round(h * scale)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uDpr, scale)

      const newCols = Math.ceil(w / CELL) + 2 * PAD
      const newRows = Math.ceil(h / CELL) + 2 * PAD
      if (newCols === cols && newRows === rows) return
      // Carry the current water over, so resizing (e.g. a phone's address bar hiding
      // while scrolling) doesn't wipe ripples that are on screen
      const nextCur = new Float32Array(newCols * newRows)
      const nextPrev = new Float32Array(newCols * newRows)
      if (cur) {
        const cw = Math.min(cols, newCols)
        for (let y = 0, rh = Math.min(rows, newRows); y < rh; y++) {
          nextCur.set(cur.subarray(y * cols, y * cols + cw), y * newCols)
          nextPrev.set(prev.subarray(y * cols, y * cols + cw), y * newCols)
        }
      }
      cols = newCols
      rows = newRows
      cur = nextCur
      prev = nextPrev
      gl.uniform2f(uTexel, 1 / cols, 1 / rows)
      gl.uniform2f(uGrid, cols, rows)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, cols, rows, 0, gl.RED, gl.FLOAT, cur)
    }

    const step = () => {
      // Classic two-buffer wave equation; the result overwrites prev, then the buffers swap
      let energy = 0
      for (let y = 1; y < rows - 1; y++) {
        let i = y * cols + 1
        for (let x = 1; x < cols - 1; x++, i++) {
          const v = ((cur[i - 1] + cur[i + 1] + cur[i - cols] + cur[i + cols]) * 0.5 - prev[i]) * DAMPING
          prev[i] = v
          energy += v < 0 ? -v : v
        }
      }
      const t = cur
      cur = prev
      prev = t
      return energy / (cols * rows)
    }

    // Push the water down in a soft disc around a point (css px)
    const disturb = (px, py, radius, amount) => {
      const cx = px / CELL + PAD
      const cy = py / CELL + PAD
      const r = radius / CELL
      const x0 = Math.max(1, Math.floor(cx - r))
      const x1 = Math.min(cols - 2, Math.ceil(cx + r))
      const y0 = Math.max(1, Math.floor(cy - r))
      const y1 = Math.min(rows - 2, Math.ceil(cy + r))
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const d = Math.hypot(x - cx, y - cy) / r
          if (d < 1) cur[y * cols + x] -= amount * (0.5 + 0.5 * Math.cos(d * Math.PI))
        }
      }
    }

    // ── Render loop: runs only while the water is moving ────────────────
    let raf = 0
    let last = 0
    let acc = 0
    let calmFrames = 0

    const draw = () => {
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cols, rows, gl.RED, gl.FLOAT, cur)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    const frame = (now) => {
      acc += Math.min(now - last, 100)
      last = now
      let energy = 1
      while (acc >= STEP_MS) {
        energy = step()
        acc -= STEP_MS
      }
      draw()
      calmFrames = energy < 0.0004 ? calmFrames + 1 : 0
      if (calmFrames > 30) {
        cur.fill(0)
        prev.fill(0)
        draw()
        raf = 0
        scheduleWave() // the water is calm: the next wave may come
        return
      }
      raf = requestAnimationFrame(frame)
    }

    const wake = () => {
      calmFrames = 0
      if (raf) return
      last = performance.now()
      acc = 0
      raf = requestAnimationFrame(frame)
    }

    // Edge waves: a long, low swell starts just past a random edge (off screen) and
    // rolls inward as a broad front
    let waveTimer = 0
    const randomIn = ([a, b]) => a + Math.random() * (b - a)
    const edgeWave = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const out = (PAD * CELL) / 2 // how far past the edge it starts, css px
      const side = Math.floor(Math.random() * 4) // 0 top, 1 right, 2 bottom, 3 left
      const along = side % 2 === 0 ? w : h
      const half = Math.min(randomIn(WAVE_WIDTH), along) / 2
      const mid = randomIn([0, along])
      const strength = WAVE_STRENGTH * randomIn([0.7, 1])
      for (let s = -half; s <= half; s += CELL) {
        const a = mid + s
        const taper = 0.5 + 0.5 * Math.cos((s / half) * Math.PI) // soft ends to the front
        const [x, y] =
          side === 0 ? [a, -out] :
          side === 1 ? [w + out, a] :
          side === 2 ? [a, h + out] :
                       [-out, a]
        disturb(x, y, 20, strength * taper)
      }
    }
    // Only one wave on screen at a time: a wave is sent only when the water is still, and
    // the next is scheduled once it has fully died away (see the calm check in frame)
    const randomWave = () => {
      waveTimer = 0
      if (raf) return                 // still moving (e.g. the visitor is stirring): wait for calm
      if (document.hidden) return scheduleWave() // hidden tab: try again later
      edgeWave()
      wake()
    }
    function scheduleWave() {
      if (reduceMotion || waveTimer) return
      waveTimer = setTimeout(randomWave, randomIn(WAVE_EVERY))
    }

    // ── Input ───────────────────────────────────────────────────────────
    let stirring = false
    let lastX = 0
    let lastY = 0

    const onDown = (e) => {
      if (e.button !== 0) return
      stirring = true
      lastX = e.clientX
      lastY = e.clientY
      disturb(lastX, lastY, 22, 2.2)
      wake()
    }
    const onMove = (e) => {
      if (!stirring) return
      // Stamp along the path so fast drags leave a continuous wake
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      const dist = Math.hypot(dx, dy)
      const n = Math.max(1, Math.ceil(dist / CELL))
      const amount = Math.min(0.9, 0.25 + dist * 0.015)
      for (let k = 1; k <= n; k++) disturb(lastX + (dx * k) / n, lastY + (dy * k) / n, 14, amount / Math.sqrt(n))
      lastX = e.clientX
      lastY = e.clientY
      wake()
    }
    const onUp = () => { stirring = false }

    // Resize once the window settles, not on every event while dragging a window edge
    let resizeTimer = 0
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        resize()
        draw()
      }, 120)
    }

    resize()
    draw()
    scheduleWave()
    window.addEventListener('resize', onResize)
    if (!reduceMotion) {
      window.addEventListener('pointerdown', onDown, { passive: true })
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerup', onUp, { passive: true })
      window.addEventListener('pointercancel', onUp, { passive: true })
      window.addEventListener('blur', onUp)
    }

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(waveTimer)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('blur', onUp)
      gl.deleteTexture(tex)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
    }
  }, [])

  return <canvas ref={ref} className={styles.water} aria-hidden="true" />
}
