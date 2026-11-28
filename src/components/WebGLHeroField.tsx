import { useEffect, useRef } from "react";

interface WebGLHeroFieldProps {
  dark: boolean;
}

const VERTEX_SHADER = `#version 300 es
precision mediump float;
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision mediump float;

in vec2 v_uv;
out vec4 outColor;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_dark;

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(dot(hash2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
        dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
    mix(dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
        dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    value += amp * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return value;
}

void main() {
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 st = (v_uv - 0.5) * vec2(aspect, 1.0);
  vec2 mouseSt = (u_mouse - 0.5) * vec2(aspect, 1.0);

  float mouseDist = length(st - mouseSt);
  float mouseInfluence = exp(-mouseDist * 2.5);

  float t = u_time * 0.16;
  vec2 warp = vec2(
    fbm(st * 1.35 + vec2(t, 0.0)),
    fbm(st * 1.35 + vec2(-t * 0.75, 4.2))
  );

  vec2 dir = normalize(st - mouseSt + 0.0001);
  vec2 swirled = st + warp * 0.34 - dir * mouseInfluence * 0.12;
  float field = fbm(swirled * 2.1 + vec2(t * 0.45));

  // Architectural topographic contour lines
  float contour = abs(fract(field * 6.0) - 0.5);
  float line = 1.0 - smoothstep(0.015, 0.045, contour);

  vec3 bg = mix(vec3(0.955, 0.949, 0.935), vec3(0.055, 0.058, 0.068), u_dark);
  vec3 ink = mix(vec3(0.10, 0.11, 0.14), vec3(0.94, 0.93, 0.91), u_dark);
  vec3 vermilion = mix(vec3(0.88, 0.23, 0.16), vec3(0.94, 0.32, 0.22), u_dark);

  float glow = smoothstep(-0.35, 0.65, field);
  vec3 col = mix(bg, mix(bg, vermilion, 0.08), glow);

  float lineAlpha = line * 0.11 * (1.0 + mouseInfluence * 1.6);
  col = mix(col, mix(ink, vermilion, mouseInfluence * 0.85), clamp(lineAlpha, 0.0, 0.4));
  col = mix(col, vermilion, mouseInfluence * (u_dark > 0.5 ? 0.16 : 0.10));

  float vig = smoothstep(1.35, 0.25, length(st));
  col = mix(bg, col, 0.45 + 0.55 * vig);

  outColor = vec4(col, 1.0);
}
`;

export function WebGLHeroField({ dark }: WebGLHeroFieldProps) {
  const glCanvasRef = useRef<HTMLCanvasElement>(null);
  const darkRef = useRef(dark);

  useEffect(() => {
    darkRef.current = dark;
  }, [dark]);

  useEffect(() => {
    const canvas = glCanvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" });
    if (!gl) return;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");
    const darkLoc = gl.getUniformLocation(program, "u_dark");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.65, y: 0.45, tx: 0.65, ty: 0.45 };
    let darkLerp = darkRef.current ? 1 : 0;
    let raf = 0;
    let isVisible = true;
    const start = performance.now();

    const resize = () => {
      // Cap at 1.0 DPR for smooth atmospheric shader performance
      const w = Math.max(1, Math.floor(canvas.clientWidth));
      const h = Math.max(1, Math.floor(canvas.clientHeight));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouse.tx = (e.clientX - rect.left) / rect.width;
      mouse.ty = 1.0 - (e.clientY - rect.top) / rect.height;
    };

    const render = (now: number) => {
      if (!isVisible) {
        raf = 0;
        return;
      }
      resize();
      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;
      darkLerp += ((darkRef.current ? 1 : 0) - darkLerp) * 0.12;

      gl.useProgram(program);
      gl.enableVertexAttribArray(posLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(timeLoc, reduce ? 0 : (now - start) * 0.001);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform2f(mouseLoc, mouse.x, mouse.y);
      gl.uniform1f(darkLoc, darkLerp);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!reduce) {
        raf = requestAnimationFrame(render);
      }
    };

    // Pause WebGL loop automatically when scrolled past hero
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !raf) {
          raf = requestAnimationFrame(render);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    resize();
    raf = requestAnimationFrame(render);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div className="webgl-hero-stage" aria-hidden="true">
      <canvas ref={glCanvasRef} className="webgl-shader-canvas" />
    </div>
  );
}
