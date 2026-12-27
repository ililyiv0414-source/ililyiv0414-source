(() => {
  const surface = document.querySelector('.journal-water');
  if (!surface) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = surface.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) { surface.hidden = true; return; }

  const vertex = `
    attribute vec2 point;
    varying vec2 uv;
    void main() {
      uv = point * .5 + .5;
      gl_Position = vec4(point, 0., 1.);
    }`;
  const fragment = `
    precision highp float;
    varying vec2 uv;
    uniform float time;
    uniform vec2 size;

    float hash(vec2 p) {
      vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
      q += dot(q, q.yzx + 33.33);
      return fract((q.x+q.y)*q.z);
    }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                 mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
    }
    // A short packet of waves travels away from each point of impact.
    float ripple(vec2 p, vec2 center, float offset) {
      float age = mod(time + offset, 8.);
      float radius = length((p-center)*vec2(1.,1.85));
      float d = radius - age*39.;
      float envelope = smoothstep(0.,.8,age)*(1.-smoothstep(3.,7.,age));
      return sin(d*.32)*exp(-d*d*.00075)*envelope;
    }
    void main() {
      vec2 p = uv*size;
      vec2 flow = p*vec2(.006,.014) - time*vec2(.075,.034);
      float bend = noise(flow*.74);
      vec2 q = flow + vec2(bend,1.45*bend);
      float swell = noise(q*2.1+vec2(.08,-.17)*time);
      float fine = noise(q*vec2(5.,9.)+swell*2.-time*.26);
      vec2 r = p + vec2(bend*8.,swell*5.+fine*1.6);
      float rings = ripple(r,size*vec2(.072,.74),0.)
                  + ripple(r,size*vec2(.936,.38),3.6)
                  + ripple(r,size*vec2(.19,.17),5.8)
                  + ripple(r,size*vec2(.86,.91),1.9);
      float slope = swell*.64 + fine*.25 + bend*.11 + rings*.17;
      vec2 refraction = vec2(fine*.24,slope*1.65);
      float canopy = noise(p*.0027+refraction);
      float light = noise(q*vec2(2.4,3.6)+refraction+time*.09);
      float edge = abs(light-.5);
      float caustic = (1.-smoothstep(.004,.062,edge))*smoothstep(.33,.8,slope);
      // Muted blue-grey shade, pale willow reflections and warm sky glints.
      vec3 water = mix(vec3(.35,.56,.61),vec3(.78,.84,.76),canopy);
      water = mix(water,vec3(.84,.93,.96),smoothstep(.31,.74,slope)*.78);
      water += vec3(.15,.14,.11)*caustic + .075*rings;
      water = mix(water,vec3(1.,.99,.95),.84*smoothstep(.68,.87,slope+.12*light));
      float bank = smoothstep(.24,.51,abs(uv.x-.5));
      gl_FragColor = vec4(mix(vec3(.91,.94,.93),water,.22+.72*bank),1.);
    }`;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    surface.hidden = true;
    return;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const point = gl.getAttribLocation(program, 'point');
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
  const time = gl.getUniformLocation(program, 'time');
  const size = gl.getUniformLocation(program, 'size');
  let frame, visible = false, last = 0, elapsed = 0;
  function draw(now) {
    if (now - last >= 40) {
      elapsed += Math.min(now - last, 80) / 1000;
      last = now;
      gl.uniform1f(time, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      surface.style.visibility = 'visible';
    }
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden || reduced.matches || gl.isContextLost()) return;
    const w = surface.clientWidth, h = surface.clientHeight;
    if (!w || !h) return;
    const scale = Math.min(1, Math.sqrt(1100000 / (w*h)), 4096 / Math.max(w,h));
    surface.width = Math.round(w*scale);
    surface.height = Math.round(h*scale);
    gl.viewport(0, 0, surface.width, surface.height);
    gl.uniform2f(size, w, h);
    frame = requestAnimationFrame(draw);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(surface);
  new ResizeObserver(sync).observe(surface);
  surface.addEventListener('webglcontextlost', () => {
    cancelAnimationFrame(frame);
    surface.hidden = true;
  });
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
})();
