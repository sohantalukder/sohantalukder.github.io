"use client"

import { useEffect, useRef } from "react"

/** Fraction of CSS pixels the shader renders at; it is a soft glow, so low resolution is invisible and cheap. */
const resolutionScale = 0.35

const vertexSource = `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }`

const fragmentSource = `#version 300 es
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;
uniform float u_dark;
out vec4 color;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 p = vec2(uv.x * u_resolution.x / u_resolution.y, uv.y);
  float t = u_time * 0.045;

  // Domain-warped noise: the light folds over itself slowly, like heat haze.
  vec2 warp = vec2(fbm(p * 1.4 + vec2(t, -t)), fbm(p * 1.4 + vec2(-t * 0.8, t * 1.2) + 4.3));
  float field = fbm(p * 1.1 + warp * 1.6 + vec2(0.0, -t * 1.5));

  vec3 ember = vec3(0.941, 0.478, 0.227);
  vec3 rose = vec3(0.886, 0.502, 0.549);
  vec3 amber = vec3(0.961, 0.761, 0.478);
  vec3 tint = mix(ember, rose, smoothstep(0.25, 0.85, uv.x + (field - 0.5) * 0.6));
  tint = mix(tint, amber, smoothstep(0.55, 0.9, field) * 0.6);

  // The light pools in the lower half and gathers under the pointer.
  float pool = smoothstep(0.78, 0.05, uv.y + (field - 0.5) * 0.35);
  vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
  float lamp = smoothstep(0.42, 0.0, length((uv - u_pointer) * aspect)) * 0.45;
  float strength = clamp(pool * (0.55 + field * 0.75) + lamp * (0.4 + pool), 0.0, 1.0);
  strength *= mix(1.0, 0.72, u_dark);

  // Dither breaks up banding in the 8-bit gradient.
  strength += (hash(gl_FragCoord.xy + u_time) - 0.5) / 255.0;
  color = vec4(tint * strength, strength);
}`

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

/**
 * The hero's living ember light: a fragment shader of domain-warped noise that pools in the
 * lower half and follows the pointer. Calls `onReady` once it draws, so the static CSS glow
 * under it can step aside; without WebGL2 it renders nothing and the CSS glow stays.
 */
export function HeroLight({ onReady }: { onReady: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext("webgl2", { premultipliedAlpha: true, antialias: false })
    if (!canvas || !gl) return

    const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource)
    const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource)
    const program = gl.createProgram()
    if (!vertex || !fragment || !program) return
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "position")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const uniform = (name: string) => gl.getUniformLocation(program, name)
    const resolution = uniform("u_resolution")
    const time = uniform("u_time")
    const pointerUniform = uniform("u_pointer")
    const dark = uniform("u_dark")

    const target = { x: 0.3, y: 0.25 }
    const pointer = { ...target }
    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      target.x = (event.clientX - rect.left) / rect.width
      target.y = 1 - (event.clientY - rect.top) / rect.height
    }

    const resize = () => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * resolutionScale))
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * resolutionScale))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    resize()

    let frame = 0
    let visible = true
    let announced = false
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) schedule()
    })
    intersection.observe(canvas)

    const start = performance.now()
    function draw(now: number) {
      if (!visible || document.hidden) return
      pointer.x += (target.x - pointer.x) * 0.05
      pointer.y += (target.y - pointer.y) * 0.05
      gl!.uniform2f(resolution, canvas!.width, canvas!.height)
      gl!.uniform1f(time, (now - start) / 1000)
      gl!.uniform2f(pointerUniform, pointer.x, pointer.y)
      gl!.uniform1f(dark, document.documentElement.classList.contains("dark") ? 1 : 0)
      gl!.drawArrays(gl!.TRIANGLES, 0, 3)
      if (!announced) {
        announced = true
        onReady()
      }
      frame = requestAnimationFrame(draw)
    }
    const onVisibility = () => {
      if (!document.hidden) schedule()
    }

    window.addEventListener("pointermove", onPointer, { passive: true })
    document.addEventListener("visibilitychange", onVisibility)
    schedule()

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersection.disconnect()
      window.removeEventListener("pointermove", onPointer)
      document.removeEventListener("visibilitychange", onVisibility)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
    }
  }, [onReady])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
}
