import * as THREE from 'three'

const noise = /* glsl */ `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
`

const flameRamp = /* glsl */ `
  vec3 flameRamp(float u) {
    vec3 red = vec3(.86, .058, .038), orange = vec3(.93, .215, .045), gold = vec3(.97, .43, .05);
    return u < .5 ? mix(red, orange, u * 2.) : mix(orange, gold, clamp(u * 2. - 1., 0., 1.));
  }
`

/** Dark polished stone that glows from the seam, in the logo's own gradient. */
export function createBladeMaterial(uniforms: { uPower: { value: number }; uTime: { value: number } }) {
  const material = new THREE.MeshPhysicalMaterial({
    color: '#120808',
    roughness: 0.24,
    metalness: 0.35,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.25,
  })
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aFlame, aSeam;\nvarying float vFlame, vSeam;\nvarying vec3 vLocal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFlame = aFlame; vSeam = aSeam; vLocal = position;')
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>\nvarying float vFlame, vSeam;\nvarying vec3 vLocal;\nuniform float uPower, uTime;\n${noise}${flameRamp}`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        /* glsl */ `#include <emissivemap_fragment>
        float facing = saturate(dot(normalize(vViewPosition), normal));
        float rim = pow(1. - facing, 2.4);
        float drift = noise(vec2(vLocal.x * 2.2, vLocal.y * 1.6 - uTime * .22));
        float body = pow(vSeam, 2.1) * (.5 + .55 * drift);
        float core = pow(vSeam, 9.);
        vec3 flame = flameRamp(vFlame * .9 + core * .3);
        // Embers cool toward red, never toward olive.
        flame = mix(flame * vec3(1., .34, .3), flame, smoothstep(.0, .75, body));
        totalEmissiveRadiance += flame * (body * 1.05 + rim * .5 + .02) * uPower;
        totalEmissiveRadiance += vec3(1., .5, .13) * core * .6 * uPower;`,
      )
  }
  return material
}

/** Full-screen sky: night above, embers at the horizon. Dithered so it never bands. */
export function createSkyMaterial() {
  return new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uHorizon: { value: 0.25 },
      uCenter: { value: new THREE.Vector2(0.7, 0.4) },
      uAspect: { value: 1.6 },
      uPower: { value: 1 },
      uFade: { value: 0 },
      uTime: { value: 0 },
    },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1., 1.); }',
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform float uHorizon, uAspect, uPower, uFade, uTime;
      uniform vec2 uCenter;
      ${noise}
      void main() {
        vec3 night = vec3(.0034, .003, .0042);
        float h = max(vUv.y - uHorizon, 0.);
        vec2 d = vec2((vUv.x - uCenter.x) * uAspect, h);
        float haze = noise(vec2(vUv.x * 3. + uTime * .015, vUv.y * 5.)) * .5 + noise(vec2(vUv.x * 7. - uTime * .02, vUv.y * 11.)) * .25;
        float low = exp(-h * 6.8) * exp(-d.x * d.x * .5);
        float wide = exp(-h * 2.5) * exp(-d.x * d.x * .3);
        vec3 col = night;
        col += vec3(.017, .0045, .011) * wide * (.6 + haze);
        col += vec3(.30, .040, .012) * low * (.45 + haze) * uPower;
        col += vec3(.62, .19, .03) * exp(-length(d * vec2(1., 1.7)) * 4.8) * .5 * uPower;
        col = mix(col, night, uFade);
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb += (hash(gl_FragCoord.xy) - .5) / 110.;
      }`,
  })
}

/** Polished floor: mostly opaque, so the mirrored flame below reads as a reflection. */
export function createFloorMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uPower: { value: 1 }, uFade: { value: 0 }, uOrigin: { value: new THREE.Vector2() } },
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      void main() { vec4 w = modelMatrix * vec4(position, 1.); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: /* glsl */ `
      varying vec3 vWorld;
      uniform float uPower, uFade;
      uniform vec2 uOrigin;
      ${noise}
      void main() {
        vec2 p = vWorld.xz - uOrigin;
        float d = length(p * vec2(1., .8));
        float grain = noise(vWorld.xz * vec2(2.2, 9.)) * .6 + noise(vWorld.xz * vec2(7., 34.)) * .4;
        vec3 col = vec3(.0036, .003, .0042);
        col += vec3(.40, .095, .018) * exp(-d * 1.2) * (.35 + .5 * grain) * uPower;
        col += vec3(.085, .013, .008) * exp(-d * .36) * (.35 + .5 * grain) * uPower;
        // Toward the horizon the floor picks up the sky, so the two meet softly.
        float far = smoothstep(-5., -34., vWorld.z);
        float across = p.x / max(6., 7. - vWorld.z);
        col += vec3(.17, .026, .009) * far * exp(-across * across * 2.4) * (.55 + .6 * grain) * uPower;
        float alpha = mix(.68, .97, smoothstep(.3, 5., d)) + grain * .07;
        gl_FragColor = vec4(mix(col, vec3(.0034, .003, .0042), uFade), alpha);
        #include <colorspace_fragment>
        gl_FragColor.rgb += (hash(gl_FragCoord.xy) - .5) / 110.;
      }`,
  })
}

/** Light leaving the seam: a soft halo and a widening shaft. */
export function createBeamMaterial(kind: 'halo' | 'shaft') {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uPower: { value: 1 }, uTime: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform float uPower, uTime;
      ${noise}
      void main() {
        ${
          kind === 'halo'
            ? /* glsl */ `
        vec2 p = vUv * 2. - 1.;
        float edge = smoothstep(1., .2, length(p));
        float a = exp(-length(p * vec2(3.4, 1.35)) * 2.6) * edge;
        vec3 col = mix(vec3(.85, .12, .04), vec3(1., .5, .14), a);`
            : /* glsl */ `
        float y = vUv.y;
        float width = mix(.05, .46, y);
        float x = (vUv.x - .5) / width;
        float dust = .55 + .6 * noise(vec2(x * 2.4, y * 3. - uTime * .06)) * noise(vec2(x * 7. + 4., y * 5. - uTime * .1));
        float a = exp(-x * x * 3.2) * pow(1. - y, 1.7) * smoothstep(0., .06, y) * dust;
        vec3 col = mix(vec3(1., .46, .13), vec3(.75, .1, .06), y);`
        }
        gl_FragColor = vec4(col * a * uPower, a);
        #include <colorspace_fragment>
      }`,
  })
}
