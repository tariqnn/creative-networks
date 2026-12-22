'use client'

import { useEffect, useRef, useState } from 'react'

const vertex = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}'
// The video is a dark robot on white. Brightness becomes transparency, so there is never a white box.
// A soft lime glow is painted behind it: invisible on the lime hero, but it keeps the robot visible in
// browsers that force their own dark mode (Samsung Internet), because those recolour CSS and leave pictures alone.
const fragment = 'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){float a=1.-dot(texture2D(t,v).rgb,vec3(.299,.587,.114));a=a<.02?0.:a;float g=1.-smoothstep(.27,.49,distance(v,vec2(.5,.55)));gl_FragColor=vec4(vec3(.7765,1.,0.)*g*(1.-a),a+g*(1.-a));}'

function painter(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false })
  const program = gl?.createProgram()
  if (!gl || !program) return null
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW)
  const p = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(p)
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  for (const [name, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) {
    gl.texParameteri(gl.TEXTURE_2D, name, value)
  }
  return (video: HTMLVideoElement) => {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
  }
}

/** A still picture first, then a light looping video once the page has finished loading. */
export default function Robot() {
  const [ready, setReady] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (!el || saveData || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let last = -1
    let observer: IntersectionObserver | undefined
    let video: HTMLVideoElement | undefined

    const start = () => {
      const paint = painter(el)
      if (!paint) return
      const v = (video = document.createElement('video'))
      Object.assign(v, { muted: true, loop: true, playsInline: true, src: '/media/robot.mp4' })
      const tick = () => {
        if (v.readyState >= 2 && v.currentTime !== last) {
          last = v.currentTime
          paint(v)
          setReady(true)
        }
        frame = requestAnimationFrame(tick)
      }
      observer = new IntersectionObserver(([e]) => {
        cancelAnimationFrame(frame)
        if (e.isIntersecting) v.play().then(() => { cancelAnimationFrame(frame); tick() }).catch(() => {})
        else v.pause()
      })
      observer.observe(el)
    }
    const lost = () => setReady(false)
    el.addEventListener('webglcontextlost', lost)
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => {
      window.removeEventListener('load', start)
      el.removeEventListener('webglcontextlost', lost)
      observer?.disconnect()
      cancelAnimationFrame(frame)
      video?.pause()
    }
  }, [])

  return (
    <div aria-hidden="true" className="robot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/robot-glow.webp" alt="" width={880} height={864} fetchPriority="high" className={ready ? 'opacity-0' : ''} />
      <canvas ref={canvas} width={880} height={864} className={ready ? '' : 'opacity-0'} />
    </div>
  )
}
