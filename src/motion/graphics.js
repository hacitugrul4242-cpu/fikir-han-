import { vertex, fragment } from './shaders.js';

const uniforms = ['photo','mask','crop','anchor','camera','spot','screen','time','travel','light','mode','amount','progress'];

export function createGraphics(invalidate) {
  const canvas = document.createElement('canvas');
  canvas.className = 'motion-canvas';
  canvas.setAttribute('aria-hidden','true');
  canvas.hidden = true;
  let gl;
  let pipeline;
  let disposed = false;
  let software = false;
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(message);
    }
    return shader;
  }
  function createTexture(index) {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0+index);
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
    return { texture, source:null, url:'' };
  }
  function build() {
    const program = gl.createProgram();
    const vs = compile(gl.VERTEX_SHADER,vertex);
    const fs = compile(gl.FRAGMENT_SHADER,fragment);
    gl.attachShader(program,vs);
    gl.attachShader(program,fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {
      const message = gl.getProgramInfoLog(program);
      gl.deleteProgram(program);
      throw new Error(message);
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program,'a');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
    const slots = Object.fromEntries(uniforms.map(name => [name, gl.getUniformLocation(program,name)]));
    gl.uniform1i(slots.photo,0);
    gl.uniform1i(slots.mask,1);
    const textures = [createTexture(0),createTexture(1)];
    return { program,buffer,slots,textures };
  }
  function upload(index, image) {
    if (!image?.complete || !image.naturalWidth) return;
    const entry = pipeline.textures[index];
    const url = image.currentSrc || image.src;
    if (entry.source === image && entry.url === url) return;
    gl.activeTexture(gl.TEXTURE0+index);
    gl.bindTexture(gl.TEXTURE_2D,entry.texture);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    entry.source = image;
    entry.url = url;
  }
  function hide() { canvas.hidden = true; }
  function releaseImages() {
    if (!pipeline || gl.isContextLost()) return;
    pipeline.textures.forEach((entry,index) => {
      if (!entry.source) return;
      gl.activeTexture(gl.TEXTURE0+index);
      gl.bindTexture(gl.TEXTURE_2D,entry.texture);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
      entry.source=null;
      entry.url='';
    });
  }
  function dispose() {
    disposed = true;
    hide();
    canvas.remove();
    if (!pipeline || gl.isContextLost()) return;
    for (const entry of pipeline.textures) gl.deleteTexture(entry.texture);
    gl.deleteBuffer(pipeline.buffer);
    gl.deleteProgram(pipeline.program);
    pipeline = null;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  try {
    gl = canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,premultipliedAlpha:false,powerPreference:'low-power'});
    if (gl) {
      const info=gl.getExtension('WEBGL_debug_renderer_info');
      software=!!info && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
      pipeline = build();
    }
  } catch {
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return null;
  }
  if (!pipeline) return null;
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    if (disposed) return;
    pipeline = null;
    hide();
    invalidate();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    if (disposed) return;
    try { pipeline = build(); } catch { pipeline = null; }
    invalidate();
  });
  return {
    canvas, hide, dispose, releaseImages,
    ready: () => !!pipeline && !gl.isContextLost(),
    draw(host, options) {
      if (!this.ready()) return false;
      const { mode, image, mask, quality, time = 0, travel = 0, progress = 0, camera = [0,0],
        spot = [.5,.5], light = 0, anchor = [.5,.5] } = options;
      if (mode !== 3 && (!image?.complete || !image.naturalWidth)) return false;
      if (mode < 3 && (!mask?.complete || !mask.naturalWidth)) return false;
      const overlay = mode >= 3;
      if (canvas.parentElement !== host) host.prepend(canvas);
      canvas.classList.toggle('motion-overlay',overlay);
      canvas.dataset.effect = ['','depth','courtyard','ebru','passage'][mode];
      const w = overlay ? innerWidth : host.clientWidth;
      const h = overlay ? innerHeight : host.clientHeight;
      if (!w || !h) return false;
      const high=quality==='high';
      const pixelBudget=software ? (overlay ? 110000 : high ? 195000 : 135000) : high ? 1550000 : 480000;
      const ratio = Math.min(high ? Math.min(devicePixelRatio,1.35) : .67,Math.sqrt(pixelBudget/(w*h)));
      const width = Math.max(2,Math.round(w*ratio));
      const height = Math.max(2,Math.round(h*ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0,0,width,height);
      }
      const imageAspect = image?.naturalWidth / image?.naturalHeight || 1;
      const relative = w / h / imageAspect;
      try {
        upload(0,image);
        upload(1,mask);
        const u = pipeline.slots;
        gl.uniform2f(u.crop,Math.min(1,relative),Math.min(1,1/relative));
        gl.uniform2f(u.anchor,...anchor);
        gl.uniform2f(u.camera,...camera);
        gl.uniform2f(u.spot,...spot);
        gl.uniform2f(u.screen,w,h);
        gl.uniform1f(u.time,time);
        gl.uniform1f(u.travel,travel);
        gl.uniform1f(u.light,light);
        gl.uniform1f(u.mode,mode);
        gl.uniform1f(u.amount,quality === 'high' ? 1 : .57);
        gl.uniform1f(u.progress,progress);
        gl.drawArrays(gl.TRIANGLES,0,3);
        canvas.hidden = false;
        return true;
      } catch {
        hide();
        return false;
      }
    },
  };
}
