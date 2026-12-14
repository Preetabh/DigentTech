// One point buffer for the entire illustration. Smooth the circle edge in pixels.
export function dotRenderer(canvas, particles) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'low-power' })
  if (!gl) return canvasDots(canvas, particles)
  const program = gl.createProgram()
  function attach(type, source) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  attach(
    gl.VERTEX_SHADER,
    `#version 300 es
    layout(location=0) in vec3 dotData;
    layout(location=1) in vec4 color;
    uniform vec3 surface;
    out vec4 tint;
    out float diameter;
    void main(){
      gl_Position=vec4(2.0*dotData.x/surface.x-1.0,1.0-2.0*dotData.y/surface.y,0,1);
      diameter=dotData.z*surface.z;
      gl_PointSize=diameter+2.0;
      tint=color;
      if(diameter<.01)gl_Position=vec4(-2,-2,0,1);
    }`,
  )
  attach(
    gl.FRAGMENT_SHADER,
    `#version 300 es
    precision highp float;
    in vec4 tint;
    in float diameter;
    out vec4 result;
    void main(){
      float dist=length(gl_PointCoord-.5)*(diameter+2.0);
      float edge=.5*diameter-dist;
      float alpha=smoothstep(-.6,.6,edge)*tint.a;
      result=vec4(tint.rgb*alpha,alpha);
    }`,
  )
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const surface = gl.getUniformLocation(program, 'surface')
  const color = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, color)
  gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(particles.flatMap((d) => d.color)), gl.DYNAMIC_DRAW)
  gl.enableVertexAttribArray(1)
  gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 0, 0)
  const coords = new Float32Array(particles.length * 3)
  const position = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, position)
  gl.bufferData(gl.ARRAY_BUFFER, coords.byteLength, gl.DYNAMIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0)
  return {
    coords,
    resize(w, h, scale) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform3f(surface, w, h, scale)
    },
    paint(count = particles.length, tints) {
      gl.clear(gl.COLOR_BUFFER_BIT)
      if (tints) {
        gl.bindBuffer(gl.ARRAY_BUFFER, color)
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, tints, 0, count * 4)
        gl.bindBuffer(gl.ARRAY_BUFFER, position)
      }
      if (count) gl.bufferSubData(gl.ARRAY_BUFFER, 0, coords, 0, count * 3)
      gl.drawArrays(gl.POINTS, 0, count)
    },
    dispose() {
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}
function canvasDots(canvas, particles) {
  const ctx = canvas.getContext('2d')
  const coords = new Float32Array(particles.length * 3)
  const inks = particles.map((d) => 'rgba(' + d.color.slice(0, 3).join(',') + ',' + d.color[3] / 255 + ')')
  return {
    coords,
    resize(w, h, s) {
      ctx.setTransform(s, 0, 0, s, 0, 0)
    },
    paint(count = particles.length, tints) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      let last = ''
      for (let i = 0; i < count; i++) {
        const k = i * 4
        const ink = tints ? (tints[k] << 16) | (tints[k + 1] << 8) | tints[k + 2] : inks[i]
        if (last !== ink) {
          if (last !== '') ctx.fill()
          last = ink
          ctx.fillStyle = tints ? '#' + ink.toString(16).padStart(6, '0') : ink
          ctx.beginPath()
        }
        const x = coords[3 * i],
          y = coords[3 * i + 1],
          r = coords[3 * i + 2] / 2
        ctx.moveTo(x + r, y)
        ctx.arc(x, y, r, 0, Math.PI * 2)
      }
      if (last) ctx.fill()
    },
    dispose() {},
  }
}
