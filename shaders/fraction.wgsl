// Fractional CTO dial: the lit arc is the share of a CTO's week you hire.
struct Params {
  time: f32,
  aspect: f32,
  fraction: f32,
  pointer: vec2f,
}
@group(0) @binding(0) var<uniform> params: Params;

const TAU = 6.28318530718;

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let t = params.time;
  let p = vec2f((uv.x - 0.5) * params.aspect, uv.y - 0.5);
  let bg = vec3f(0.035, 0.038, 0.047);
  let emerald = vec3f(0.063, 0.725, 0.506);
  let ice = vec3f(0.62, 0.95, 0.86);
  var col = bg;

  let r = length(p);
  // Angle measured clockwise from 12 o'clock, in 0..1.
  let a = fract(atan2(p.x, -p.y) / TAU);

  // Outer tick ring: 40 ticks, one per hour of a full-time week.
  let tickA = fract(a * 40.0);
  let tick = (1.0 - smoothstep(0.06, 0.1, abs(tickA - 0.5)))
           * (1.0 - smoothstep(0.0, 0.012, abs(r - 0.40)));
  let tickLit = step(a, params.fraction);
  col += mix(vec3f(0.16), emerald, tickLit) * tick;

  // Main arc.
  let band = 1.0 - smoothstep(0.022, 0.028, abs(r - 0.31));
  let filled = 1.0 - smoothstep(params.fraction - 0.004, params.fraction + 0.004, a);
  let flow = 0.75 + 0.25 * sin(a * 60.0 - t * 2.5);
  col += vec3f(0.085) * band * (1.0 - filled);
  col += emerald * band * filled * flow;

  // Leading edge.
  let ea = params.fraction * TAU;
  let edge = 0.31 * vec2f(sin(ea), -cos(ea));
  let ed = length(p - edge);
  col += ice * exp(-ed * ed * 1800.0) * 1.1;
  col += emerald * exp(-ed * ed * 120.0) * 0.35;

  // Inner breathing core.
  let coreR = 0.17 + 0.006 * sin(t * 1.3);
  let inner = 1.0 - smoothstep(coreR - 0.003, coreR + 0.003, r);
  let sweep = pow(max(cos((a - fract(t * 0.08)) * TAU), 0.0), 18.0);
  col += emerald * inner * (0.05 + 0.10 * sweep);
  col += emerald * (1.0 - smoothstep(0.0, 0.004, abs(r - coreR))) * 0.5;

  let pd = p - vec2f((params.pointer.x - 0.5) * params.aspect, params.pointer.y - 0.5);
  col += emerald * 0.05 * exp(-dot(pd, pd) * 12.0);
  return vec4f(col, 1.0);
}
