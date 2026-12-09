// Full-page living backdrop: domain-warped field with contour lines,
// plus the hero "venture core" that dissolves as the page scrolls.
struct Params {
  time: f32,
  aspect: f32,
  scroll: f32,
  wide: f32,
  pointer: vec2f,
}
@group(0) @binding(0) var<uniform> params: Params;

fn hash21(p: vec2f) -> f32 {
  var q = fract(p * vec2f(123.34, 456.21));
  q += dot(q, q + 45.32);
  return fract(q.x * q.y);
}

fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  let a = hash21(i);
  let b = hash21(i + vec2f(1.0, 0.0));
  let c = hash21(i + vec2f(0.0, 1.0));
  let d = hash21(i + vec2f(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

fn fbm(p0: vec2f) -> f32 {
  var p = p0;
  var v = 0.0;
  var a = 0.5;
  for (var i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2f(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let t = params.time;
  var p = vec2f((uv.x - 0.5) * params.aspect, uv.y - 0.5);
  let ptr = vec2f((params.pointer.x - 0.5) * params.aspect, params.pointer.y - 0.5);

  // The field drifts with scroll so the page feels like one continuous surface.
  let q = p * 1.6 + vec2f(0.0, params.scroll * 1.4);
  let w1 = vec2f(fbm(q + vec2f(0.0, t * 0.05)), fbm(q + vec2f(5.2, 1.3) - t * 0.04));
  let w2 = vec2f(fbm(q + 3.0 * w1 + vec2f(1.7, 9.2)), fbm(q + 3.0 * w1 + vec2f(8.3, 2.8)));
  let f = fbm(q + 2.4 * w2);

  let ink = vec3f(0.024, 0.024, 0.031);
  let deep = vec3f(0.012, 0.085, 0.066);
  let emerald = vec3f(0.063, 0.725, 0.506);
  let ice = vec3f(0.62, 0.95, 0.86);

  var col = mix(ink, deep, smoothstep(0.25, 0.85, f) * 0.9);

  // Topographic contour lines.
  let bands = f * 14.0;
  let contour = smoothstep(0.94, 1.0, abs(fract(bands) - 0.5) * 2.0);
  col += emerald * contour * 0.07 * (0.4 + f);

  // Pointer light.
  let pd = length(p - ptr);
  col += emerald * 0.10 * exp(-pd * pd * 9.0);

  // Venture core: only meaningful near the top of the page.
  let fade = 1.0 - smoothstep(0.0, 0.9, params.scroll);
  if (fade > 0.001) {
    let c = mix(vec2f(params.aspect * 0.2, 0.3), vec2f(params.aspect * 0.24, -0.02), params.wide);
    let r0 = mix(0.20, 0.27, params.wide);
    let d = p - c + (ptr - c) * 0.03;
    let ang = atan2(d.y, d.x);
    let rad = length(d);
    let wob = 0.008 * sin(ang * 3.0 + t * 0.7) + 0.005 * sin(ang * 5.0 - t * 1.1)
            + 0.012 * (fbm(d * 3.0 + t * 0.15) - 0.5);
    let sd = rad - (r0 + wob);

    // Body: dark glass with a fresnel rim.
    let inside = 1.0 - smoothstep(-0.004, 0.004, sd);
    let rim = pow(clamp(1.0 + sd / r0, 0.0, 1.0), 5.0);
    let swirl = fbm(d * 5.0 + w2 * 2.0 + vec2f(t * 0.1, 0.0));
    var body = mix(vec3f(0.01, 0.03, 0.03), deep * 1.6, swirl);
    body += (emerald * rim * 0.9 + ice * pow(rim, 3.0) * 0.5) * (0.45 + 0.55 * params.wide);
    col = mix(col, body, inside * fade * (0.35 + 0.65 * params.wide));

    // Halo and three orbits: incubate, build, accelerate.
    col += emerald * 0.22 * exp(-max(sd, 0.0) * 9.0) * (1.0 - inside) * fade * (0.4 + 0.6 * params.wide);
    for (var i = 0; i < 3; i++) {
      let fi = f32(i);
      let orbit = r0 * (1.35 + fi * 0.33);
      let ring = 1.0 - smoothstep(0.0, 0.0035, abs(rad - orbit));
      let a = t * (0.35 - fi * 0.08) + fi * 2.1;
      let sat = c + orbit * vec2f(cos(a), sin(a));
      let sdot = exp(-dot(p - sat, p - sat) * 2600.0);
      let trail = pow(max(cos(ang - a), 0.0), 24.0);
      col += emerald * ring * (0.05 + 0.35 * trail) * fade * params.wide;
      col += ice * sdot * 1.2 * fade * params.wide;
    }
  }

  // Vignette and film grain keep gradients from banding.
  col *= 1.0 - 0.55 * dot(p * vec2f(0.8, 1.1), p * vec2f(0.8, 1.1));
  col += (hash21(uv * 913.0 + t) - 0.5) * 0.018;
  return vec4f(max(col, vec3f(0.0)), 1.0);
}
