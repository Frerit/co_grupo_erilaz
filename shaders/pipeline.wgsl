// Three-stage venture pipeline: incubate -> build -> accelerate.
struct Params {
  time: f32,
  aspect: f32,
  stage: f32,
  pointer: vec2f,
}
@group(0) @binding(0) var<uniform> params: Params;

fn hash11(x: f32) -> f32 {
  return fract(sin(x * 127.1) * 43758.5453);
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let t = params.time;
  let p = vec2f(uv.x * params.aspect, uv.y);
  let bg = vec3f(0.035, 0.038, 0.047);
  let emerald = vec3f(0.063, 0.725, 0.506);
  let ice = vec3f(0.62, 0.95, 0.86);
  var col = bg;

  // Dot grid.
  let g = fract(p * 22.0) - 0.5;
  col += vec3f(0.05) * (1.0 - smoothstep(0.03, 0.07, length(g)));

  // The path rises from left to right: each stage sits higher than the last.
  let x = uv.x;
  let pathY = 0.72 - 0.44 * smoothstep(0.08, 0.92, x) + 0.03 * sin(x * 9.0 + t * 0.8);
  let dy = uv.y - pathY;
  let core = exp(-dy * dy * 5200.0);
  let glow = exp(-dy * dy * 160.0);

  // Brightness grows up to the active stage.
  let stageX = 0.18 + params.stage * 0.32;
  let lit = 1.0 - smoothstep(stageX - 0.02, stageX + 0.06, x);
  col += emerald * (core * (0.25 + 0.75 * lit) + glow * 0.12 * (0.3 + lit));

  // Particles travelling along the path.
  for (var i = 0; i < 9; i++) {
    let fi = f32(i);
    let px = fract(t * (0.07 + 0.03 * hash11(fi)) + hash11(fi + 3.0));
    let py = 0.72 - 0.44 * smoothstep(0.08, 0.92, px) + 0.03 * sin(px * 9.0 + t * 0.8);
    let d = vec2f((x - px) * params.aspect, uv.y - py);
    col += ice * exp(-dot(d, d) * 9000.0) * 0.9;
  }

  // Stage nodes.
  for (var i = 0; i < 3; i++) {
    let fi = f32(i);
    let nx = 0.18 + fi * 0.32;
    let ny = 0.72 - 0.44 * smoothstep(0.08, 0.92, nx) + 0.03 * sin(nx * 9.0 + t * 0.8);
    let d = length(vec2f((x - nx) * params.aspect, uv.y - ny));
    let on = 1.0 - smoothstep(0.0, 0.6, abs(params.stage - fi));
    let r = 0.045 + 0.02 * on;
    let ring = 1.0 - smoothstep(0.0, 0.006, abs(d - r));
    let pulse = 1.0 - smoothstep(0.0, 0.01, abs(d - r - fract(t * 0.5) * 0.09));
    let dotc = 1.0 - smoothstep(r * 0.35, r * 0.45, d);
    col = mix(col, bg * 0.6, (1.0 - smoothstep(r, r + 0.004, d)) * 0.9);
    col += emerald * ring * (0.35 + 0.65 * on);
    col += mix(emerald * 0.4, ice, on) * dotc;
    col += emerald * pulse * on * (1.0 - fract(t * 0.5)) * 0.6;
  }

  let pd = vec2f((x - params.pointer.x) * params.aspect, uv.y - params.pointer.y);
  col += emerald * 0.06 * exp(-dot(pd, pd) * 14.0);
  return vec4f(col, 1.0);
}
