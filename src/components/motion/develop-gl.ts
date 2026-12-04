// Lazy chunk: the "developing print" shader. One uniform does the work:
// uProgress 0 = inverted, red-safelight, grainy; 1 = true colour.
// Darks develop first (a faint print, then colour), like paper in the tray.
import { Mesh, Program, Renderer, Texture, Triangle } from "ogl";

const vertex = /* glsl */ `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const fragment = /* glsl */ `
precision highp float;
uniform sampler2D tMap;
uniform float uProgress;
uniform float uSeed;
uniform vec2 uCover;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = (vUv - 0.5) * uCover + 0.5;
  uv.y = 1.0 - uv.y;
  vec3 colour = texture2D(tMap, uv).rgb;
  float luma = dot(colour, vec3(0.299, 0.587, 0.114));

  // Negative under a red safelight.
  vec3 negative = vec3(1.0 - luma) * vec3(1.0, 0.16, 0.11);
  // Each pixel develops on its own clock: darks first.
  float p = clamp(uProgress * 1.4 - luma * 0.4, 0.0, 1.0);
  vec3 latent = vec3(luma) * vec3(0.92, 0.5, 0.42);
  vec3 col = mix(negative, latent, smoothstep(0.0, 0.45, p));
  col = mix(col, colour, smoothstep(0.35, 1.0, p));

  float grain = (hash(vUv * 900.0 + uSeed) - 0.5) * 0.09 * (1.0 - uProgress * 0.85);
  gl_FragColor = vec4(col + grain, 1.0);
}`;

export type DevelopGL = {
  setProgress: (p: number) => void;
  /** Plays 0 → 1 with out-expo over `ms`. Returns a stop function. */
  play: (ms: number, onDone: () => void) => () => void;
  dispose: () => void;
};

// The one deliberate exception to "one clock": this 1.25 s develop runs before GSAP is
// loaded (GSAP is kept out of first-load JS), so it drives its own short-lived frames.
const outExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Returns null if WebGL is unavailable; the caller then uses the CSS crossfade. */
export function createDevelop(canvas: HTMLCanvasElement, image: HTMLImageElement): DevelopGL | null {
  let renderer: Renderer;
  try {
    renderer = new Renderer({ canvas, dpr: Math.min(window.devicePixelRatio || 1, 2), alpha: false, antialias: false });
  } catch {
    return null;
  }
  const gl = renderer.gl;
  if (!gl) return null;

  const rect = canvas.getBoundingClientRect();
  renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height));

  // object-fit: cover in UV space
  const boxRatio = rect.width / Math.max(1, rect.height);
  const imgRatio = image.naturalWidth / Math.max(1, image.naturalHeight);
  const cover: [number, number] = boxRatio > imgRatio ? [1, imgRatio / boxRatio] : [boxRatio / imgRatio, 1];

  const texture = new Texture(gl, { image, generateMipmaps: false, minFilter: gl.LINEAR, magFilter: gl.LINEAR });
  const program = new Program(gl, {
    vertex,
    fragment,
    uniforms: {
      tMap: { value: texture },
      uProgress: { value: 0 },
      uSeed: { value: Math.random() * 10 },
      uCover: { value: cover },
    },
  });
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

  const render = () => renderer.render({ scene: mesh });
  render();

  const setProgress = (p: number) => {
    program.uniforms.uProgress.value = p;
    program.uniforms.uSeed.value = (program.uniforms.uSeed.value + 0.37) % 10;
    render();
  };

  return {
    setProgress,
    play(ms, onDone) {
      let raf = 0;
      const t0 = performance.now();
      const frame = (now: number) => {
        const t = Math.min(1, (now - t0) / ms);
        setProgress(outExpo(t));
        if (t < 1) raf = requestAnimationFrame(frame);
        else onDone();
      };
      raf = requestAnimationFrame(frame);
      return () => cancelAnimationFrame(raf);
    },
    dispose() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
