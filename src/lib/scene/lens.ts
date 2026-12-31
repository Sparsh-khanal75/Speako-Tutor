import { DepthTexture, HalfFloatType, LinearMipmapLinearFilter, Mesh, OrthographicCamera, PlaneGeometry, ShaderMaterial, Vector2, WebGLRenderTarget, type PerspectiveCamera, type Scene, type WebGLRenderer } from "three";

/**
 * A camera lens: what is nearer or further than the focus turns into soft discs.
 * A pixel only spreads as far as its own blur reaches, so a sharp letter never bleeds,
 * and a blurred one in front spills over what is behind it.
 */
const fragment = /* glsl */ `
uniform sampler2D image, depth;
uniform vec2 size;
uniform float near, far, focus, aperture, most;
varying vec2 at;

float metres(vec2 p) {
  float z = texture2D(depth, p).x;
  return near * far / (far - z * (far - near));
}
float blur(float d) {
  return min(abs(1. / focus - 1. / d) * aperture, 1.) * most;
}
vec3 film(vec3 x) {
  x *= .92;
  return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.);
}
void main() {
  float here = metres(at);
  float own = blur(here);
  float turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) * 6.2831853;

  // How far to look: this pixel's own blur, or that of something nearer that may spill over it.
  float reach = own;
  for (int i = 0; i < 12; i++) {
    float a = float(i) * 2.39996323 + turn;
    float d = metres(at + vec2(cos(a), sin(a)) * most * sqrt((float(i) + .5) / 12.) / size);
    if (d < here) reach = max(reach, blur(d));
  }

  vec3 sum = texture2D(image, at).rgb;
  float count = 1.;
  if (reach > .6) {
    // Each sample stands for a patch of the disc, read from a smaller copy of the picture.
    float lod = log2(max(1., reach * .3));
    for (int i = 0; i < TAPS; i++) {
      float r = reach * sqrt((float(i) + .5) / float(TAPS));
      float a = float(i) * 2.39996323 + turn;
      vec2 p = at + vec2(cos(a), sin(a)) * r / size;
      float d = metres(p);
      float b = blur(d);
      if (d > here) b = min(b, own * 2.);
      sum += mix(sum / count, min(textureLod(image, p, lod).rgb, vec3(14.)), smoothstep(r - 1., r + 1., b));
      count += 1.;
    }
  }
  vec3 c = film(sum / count);
  vec2 v = at - .5;
  c *= 1. - dot(v, v) * .85;
  c = mix(1.055 * pow(c, vec3(1. / 2.4)) - .055, c * 12.92, step(c, vec3(.0031308)));
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + grain * .018, 1.);
}`;

export function makeLens(renderer: WebGLRenderer) {
  const target = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, depthTexture: new DepthTexture(1, 1) });
  const material = new ShaderMaterial({
    defines: { TAPS: 40 },
    uniforms: {
      image: { value: target.texture }, depth: { value: target.depthTexture }, size: { value: new Vector2() },
      near: { value: 0.1 }, far: { value: 100 }, focus: { value: 5 }, aperture: { value: 1 }, most: { value: 12 },
    },
    vertexShader: "varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }",
    fragmentShader: fragment,
    depthTest: false,
    depthWrite: false,
  });
  const quad = new Mesh(new PlaneGeometry(2, 2), material);
  const flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const u = material.uniforms;

  return {
    resize(width: number, height: number) {
      target.setSize(width, height);
      u.size.value.set(width, height);
      // The widest blur is the same share of the picture on every screen.
      u.most.value = Math.min(Math.max(width, height) * 0.0145, 26);
    },
    render(scene: Scene, camera: PerspectiveCamera, focus: number, aperture: number) {
      u.near.value = camera.near;
      u.far.value = camera.far;
      u.focus.value = focus;
      u.aperture.value = aperture;
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(quad, flat);
    },
    dispose() {
      target.depthTexture?.dispose();
      target.dispose();
      material.dispose();
      quad.geometry.dispose();
    },
  };
}
