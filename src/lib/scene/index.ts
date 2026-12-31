import {
  Box3, Color, DirectionalLight, Fog, Group, HemisphereLight, MathUtils, Mesh, PerspectiveCamera, PointLight, Raycaster, Scene, Texture, Vector2, Vector3, WebGLRenderer, type Material, type Object3D,
} from "three";
import { glowTexture, makeGround, makeHills, makeKite, makeLamp, makeValley, standing } from "./build";
import { makeLens } from "./lens";

/** Where the camera is at a moment of the shot. Moments: 0 the headline, 1 the kite, 2 to 3 the kite comes apart. */
type Shot = { at: number; eye: V; look: V; sharp: V; aperture: number; zoom?: number };
type V = [x: number, y: number, z: number];

/** One unit is the height of a capital letter. A wide screen reads the headline left to right, a tall one from top to bottom. */
type Set = {
  fov: number;
  /** The picture is composed for this shape. A narrower screen sees the same width. */
  shape: number;
  lines: { at: V; size: number }[];
  /** It rises by `lift` as it comes apart, clear of the ground. */
  kite: { at: V; size: number; lift: number };
  lamps: { at: V; size: number; power: number; shadow?: boolean }[];
  /** Light without a lamp, for letters that hang in the air. */
  fill: { at: V; power: number }[];
  shots: Shot[];
  /** How the kite turns when it comes apart. */
  turn: V;
};

const wide: Set = {
  fov: 32,
  shape: 1.6,
  lines: [{ at: [-8.45, 0, 0], size: 0.9 }, { at: [1.6, 0, -9], size: 1 }, { at: [11.1, 0, -18], size: 1 }],
  kite: { at: [12.5, 9.4, -26], size: 4, lift: 0 },
  lamps: [
    { at: [-9.4, 0, 2.6], size: 1.5, power: 46, shadow: true },
    { at: [1.3, 0, 2.2], size: 1.3, power: 26 },
    { at: [8.6, 0, -6.6], size: 1.5, power: 40, shadow: true },
    { at: [17.6, 0, -16.4], size: 1.5, power: 40 },
    { at: [-3.9, 0, 13.4], size: 1.4, power: 8 },
    { at: [-16, 0, -13], size: 1.6, power: 30 },
    { at: [22, 0, -24], size: 1.6, power: 30 },
  ],
  fill: [],
  shots: [
    { at: 0, eye: [0, 1.7, 21], look: [0, 2.3, 0], sharp: [-4, 0.5, 0.2], aperture: 13 },
    { at: 0.36, eye: [4.2, 1.5, 3.6], look: [5.2, 1.7, -9], sharp: [4.8, 0.5, -8.8], aperture: 11 },
    { at: 0.68, eye: [12.2, 1.6, -5.5], look: [13.4, 2.6, -18], sharp: [13.5, 0.5, -17.8], aperture: 12 },
    { at: 1, eye: [10.2, 8.4, -3.6], look: [9.2, 9.2, -26], sharp: [12.5, 9.4, -26], aperture: 26 },
    { at: 2, eye: [11.6, 8.8, -3], look: [12.5, 8.6, -26], sharp: [12.5, 9.4, -26], aperture: 26 },
    { at: 3, eye: [12.5, 10.6, 22], look: [12.5, 8.9, -26], sharp: [12.5, 9.4, -26], aperture: 8, zoom: 1.42 },
  ],
  turn: [0.05, -0.78, 0],
};

const tall: Set = {
  fov: 46,
  shape: 0.46,
  lines: [{ at: [-4.6, 5.6, 0], size: 0.92 }, { at: [-5.85, 3.1, -7], size: 1.15 }, { at: [-7.1, 0, -14], size: 1.4 }],
  kite: { at: [2.2, 16.5, -28], size: 4.6, lift: 15 },
  lamps: [
    { at: [-6.2, 0, -10.6], size: 1.8, power: 70, shadow: true },
    { at: [1.6, 0, -13], size: 2, power: 60 },
    { at: [5.2, 0, -9.6], size: 1.8, power: 60 },
    { at: [9, 0, -27], size: 2, power: 40 },
  ],
  fill: [{ at: [-5.4, 4.2, 5], power: 85 }, { at: [-6.6, 2.2, -2.8], power: 60 }],
  shots: [
    { at: 0, eye: [0, 5.4, 25.5], look: [0, 4.6, 0], sharp: [0, 6, 0.2], aperture: 14 },
    { at: 0.34, eye: [-2, 2.8, 12.5], look: [-2.1, 2.3, -7], sharp: [-2, 3.6, -6.8], aperture: 13 },
    { at: 0.66, eye: [-3, 1.7, 5], look: [-3.5, 1.4, -14], sharp: [-4, 0.7, -13.8], aperture: 14 },
    { at: 1, eye: [1.4, 14.6, 2], look: [2.2, 14.6, -28], sharp: [2.2, 16.5, -28], aperture: 30 },
    { at: 2, eye: [2, 15.4, 3], look: [2.2, 14.6, -28], sharp: [2.2, 16.5, -28], aperture: 30 },
    { at: 3, eye: [6.9, 31.5, 26], look: [6.9, 31.5, -28], sharp: [2.2, 31.5, -28], aperture: 9, zoom: 0.9 },
  ],
  turn: [-0.82, 0, 0],
};

/** A smooth path through the shots, which slows down at each one. */
function direct(shots: Shot[], moment: number) {
  const i = Math.max(0, shots.findLastIndex((s) => s.at <= moment));
  const a = shots[i];
  const b = shots[Math.min(i + 1, shots.length - 1)];
  const span = b.at - a.at || 1;
  const t = Math.min((moment - a.at) / span, 1);
  const pick = (key: "eye" | "look" | "sharp") => {
    const before = shots[Math.max(i - 1, 0)];
    const after = shots[Math.min(i + 2, shots.length - 1)];
    const slope = (p: Shot, q: Shot, n: number) => (q.at === p.at ? 0 : ((q[key][n] - p[key][n]) / (q.at - p.at)) * span * 0.6);
    const [t2, t3] = [t * t, t * t * t];
    return new Vector3(...([0, 1, 2].map((n) =>
      (2 * t3 - 3 * t2 + 1) * a[key][n] + (t3 - 2 * t2 + t) * (i === 0 ? 0 : slope(before, b, n)) + (3 * t2 - 2 * t3) * b[key][n] + (t3 - t2) * (b === after ? 0 : slope(a, after, n))) as V));
  };
  const ease = MathUtils.smoothstep(t, 0, 1);
  return { eye: pick("eye"), look: pick("look"), sharp: pick("sharp"), aperture: MathUtils.lerp(a.aperture, b.aperture, ease), zoom: MathUtils.lerp(a.zoom ?? 1, b.zoom ?? 1, ease) };
}

export type Point = { x: number; y: number };
/** Where the words on the page are, in pixels from the corner of the canvas when their screen fills the window. */
export type Page = {
  /** The corner of the text under the headline. */
  text: Point;
  /** The room for the parts of the kite, under the title and above the labels. */
  top: number;
  bottom: number;
  /** The four labels that the parts line up with. */
  labels: Point[];
};
export type Stage = {
  /** Which moment to show. With `cut` it is there at once, without the camera moving. */
  go: (moment: number, cut?: boolean) => void;
  /** Tells the camera where the words are. Call it again when they move. */
  around: (page: Page) => void;
  /** The kite lights up while its word is spoken. */
  say: (speaking: boolean) => void;
  /** Whether the paper that says bonjour is at this place on the canvas. */
  onPaper: (at: Point) => boolean;
  dispose: () => void;
};

/**
 * Builds the scene on a canvas. It only draws while something moves, then rests.
 * `onDraw` hears the moment that is on screen, where each part of the kite is in it, and how far apart they are (0 to 1).
 */
export function makeStage(canvas: HTMLCanvasElement, still: boolean, onDraw: (moment: number, parts: Point[], apart: number) => void): Stage {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false;
  const lens = makeLens(renderer);
  const night = new Color("#05080f");
  const scene = new Scene();
  scene.background = night;
  scene.fog = new Fog(night, 30, 135);
  const camera = new PerspectiveCamera(32, 1, 0.5, 220);
  const ray = new Raycaster();
  const glow = glowTexture();

  const moon = new DirectionalLight("#6f9bff", 0.5);
  moon.position.set(-8, 14, -22);
  scene.add(moon, new HemisphereLight("#31486f", "#1a0f08", 0.42));
  const valley = makeValley(glow);
  const far = new Group().add(makeHills(), valley);
  far.scale.setScalar(2.6);
  const ground = makeGround();
  ground.scale.setScalar(3);
  scene.add(far, ground);

  const lines = (["read", "touch", "hear"] as const).map((key) => standing(key).mesh);
  scene.add(...lines);
  const kite = makeKite();
  scene.add(kite.group);
  const behind = new PointLight("#ffab57", 220, 34, 1.7);
  const front = new PointLight("#ff9a4a", 70, 40, 1.6);
  scene.add(behind, front);

  let set = wide;
  const fills = [0, 1].map(() => new PointLight("#ff9a3d", 0, 26, 1.8));
  scene.add(...fills);
  let lamps: { group: Object3D; flame: Mesh; light: PointLight; power: number }[] = [];
  let apart = [0, 0, 0, 0];
  let page: Page | null = null;
  /** How the picture shrinks and shifts to fit the headline (at the start) and the parts (at the end). */
  let start = { zoom: 1, x: 0, y: 0 };
  let end = { zoom: 1, y: 0 };
  let width = 1;
  let height = 1;

  function dress(next: Set) {
    set = next;
    set.lines.forEach((l, i) => {
      lines[i].position.set(...l.at);
      lines[i].scale.setScalar(l.size);
    });
    for (const l of lamps) free(l.group);
    lamps = set.lamps.map((l) => {
      const { lamp, flame, light } = makeLamp(glow, l.power, 26);
      lamp.position.set(...l.at);
      lamp.scale.setScalar(l.size);
      if (l.shadow) {
        light.castShadow = true;
        light.shadow.mapSize.setScalar(1024);
        light.shadow.camera.near = 0.3;
        light.shadow.bias = -0.002;
        light.shadow.normalBias = 0.03;
        light.shadow.radius = 3;
      }
      scene.add(lamp);
      return { group: lamp, flame, light, power: l.power };
    });
    fills.forEach((f, i) => {
      f.intensity = set.fill[i]?.power ?? 0;
      f.position.set(...(set.fill[i]?.at ?? [0, 0, 0]));
    });
    kite.group.scale.setScalar(set.kite.size);
    hang(0);
    renderer.shadowMap.needsUpdate = true;
  }

  /** Hangs the kite and its two lights, `open` of the way up. */
  function hang(open: number) {
    const [x, y, z] = set.kite.at;
    const up = y + set.kite.lift * open;
    kite.group.position.set(x, up, z);
    behind.position.set(x + 1, up - 1.5, z - 5);
    front.position.set(x - 7, up - 5, z + 9);
  }

  function aim(m: number) {
    const shot = direct(set.shots, m);
    camera.position.copy(shot.eye);
    camera.lookAt(shot.look);
    const open = MathUtils.smoothstep(m, 2, 2.75);
    const early = 1 - MathUtils.smoothstep(m, 0, 0.5);
    camera.zoom = shot.zoom * MathUtils.lerp(1, start.zoom, early) * MathUtils.lerp(1, end.zoom, open);
    camera.updateProjectionMatrix();
    // Shifts the picture without turning the camera, as an architect's lens does.
    camera.projectionMatrix.elements[8] = -start.x * early;
    camera.projectionMatrix.elements[9] = -start.y * early - end.y * open;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
    const ahead = camera.getWorldDirection(new Vector3());
    return { focus: Math.max(shot.sharp.clone().sub(shot.eye).dot(ahead), 1), aperture: shot.aperture };
  }

  /** Where a point is on the canvas in pixels, seen from where the camera is now. */
  function spot(p: Vector3): Point {
    p.project(camera);
    return { x: ((p.x + 1) / 2) * width, y: ((1 - p.y) / 2) * height };
  }

  /** Fits the shot around the words on the page, whatever the size of the window. */
  function measure() {
    start = { zoom: 1, x: 0, y: 0 };
    end = { zoom: 1, y: 0 };
    if (!page) return;
    const across = set === wide;

    // The headline stands just above the text below it, starts where that starts, and stays in the window.
    aim(0);
    const corner = () => spot(new Vector3(...set.lines[across ? 0 : 2].at));
    const last = new Box3().setFromObject(lines[across ? 2 : 0]);
    const long = spot(new Vector3(last.max.x, last.min.y, last.max.z)).x - corner().x;
    start.zoom = Math.min(1, (width * 0.98 - page.text.x) / long);
    aim(0);
    const { x, y } = corner();
    start.x = (page.text.x - x) * (2 / width);
    start.y = (y + 28 - page.text.y) * (2 / height);

    // The parts are as big as the room they have: between title and labels, or one label apart.
    hang(1);
    kite.group.rotation.set(...set.turn);
    slide();
    const tip = (y: number) => spot(new Vector3(0, y, 0).applyMatrix4(kite.layers[0].matrixWorld)).y;
    const { top, bottom } = page;
    const room = across ? bottom - top : (page.labels[1].y - page.labels[0].y) * 0.94;
    end.zoom = Math.min(1, room / (tip(-1.2) - tip(1.05)));
    slide();
    if (across) end.y = (tip(-1.2) + tip(1.05) - top - bottom) / height;
  }

  /** Finds how far each part has to slide along the kite's own axis to stand in line with its label. */
  function slide() {
    aim(3);
    const across = set === wide;
    const inverse = camera.matrixWorldInverse;
    kite.group.updateMatrixWorld();
    const middle = kite.group.position.clone().applyMatrix4(inverse);
    const axis = new Vector3(0, 0, 1).transformDirection(kite.group.matrixWorld).transformDirection(inverse);
    const tan = Math.tan(MathUtils.degToRad(camera.fov / 2)) / camera.zoom;
    apart = page!.labels.map((label) => {
      const n = across ? ((label.x / width) * 2 - 1) * tan * camera.aspect : (1 - (label.y / height) * 2) * tan;
      const [m0, k] = across ? [middle.x, axis.x] : [middle.y, axis.y];
      return (-n * middle.z - m0) / (k + n * axis.z) / set.kite.size;
    });
    kite.layers.forEach((l, i) => l.position.set(0, 0, apart[i]));
    kite.group.updateMatrixWorld(true);
  }

  let moment = 0;
  let wanted = 0;
  let stir = 1;
  let speaking = 0;
  let speak = false;
  let frame = 0;
  let last = 0;
  let clock = 0;
  let sharpness = Math.min(devicePixelRatio, 1.5);
  let slow = 0;

  function size() {
    renderer.setPixelRatio(sharpness);
    renderer.setSize(width, height, false);
    lens.resize(Math.round(width * sharpness), Math.round(height * sharpness));
  }

  function draw() {
    const { focus, aperture } = aim(moment);
    const open = MathUtils.smoothstep(moment, 2, 2.75);
    hang(open);
    const wind = still ? 0 : stir * (1 - open);
    const sway = Math.sin(clock * 1.7) * 0.05 * wind + Math.sin(clock * 9) * 0.05 * speaking * (still ? 0 : 1);
    kite.group.rotation.set(
      set.turn[0] * open + Math.sin(clock * 1.1) * 0.04 * wind + 0.05 * (1 - open),
      set.turn[1] * open + Math.sin(clock * 0.9) * 0.1 * wind - 0.16 * (1 - Math.min(moment, 1)),
      (set.turn[2] + 0.13 * (1 - Math.min(moment, 1))) * (1 - open) + sway,
    );
    kite.layers.forEach((l, i) => {
      l.position.z = MathUtils.lerp(-0.012 * i, apart[i], open);
    });
    kite.papers.forEach((p, i) => {
      p.emissiveIntensity = (i === 0 ? 0.82 : 0.6 + open * (set === wide ? 0.12 : 0.4)) * (1 + speaking * 0.9);
    });
    for (const w of kite.wood) w.emissiveIntensity = open * 0.75;
    kite.string.scale.setScalar(1 - open);
    kite.string.visible = open < 1;
    // The headline and its lamps are behind the camera by now. They must not turn up again as it draws back.
    const past = moment > 1.5;
    for (const l of lines) l.visible = !past;
    valley.material.opacity = 1 - open * 0.7;
    for (const [i, l] of lamps.entries()) {
      const flicker = still ? 1 : 1 + (Math.sin(clock * 11 + i * 2) * 0.5 + Math.sin(clock * 17.3 + i * 5) * 0.5) * 0.09 * stir;
      for (const part of l.group.children) if (part !== l.light) part.visible = !past;
      l.light.intensity = l.power * flicker * (1 - open * 0.7);
      l.flame.scale.set(1, flicker * flicker, 1);
    }
    lens.render(scene, camera, focus, aperture);

    kite.group.updateMatrixWorld(true);
    onDraw(moment, kite.layers.map((l) => {
      const p = new Vector3(0, set === wide ? -1.2 : 0, 0).applyMatrix4(l.matrixWorld);
      if (set !== wide) p.set(0.86, 0, -0.12).applyMatrix4(l.matrixWorld);
      return spot(p);
    }), open);
  }

  function tick(now: number) {
    const passed = Math.min((now - last) / 1000, 0.1);
    last = now;
    clock += passed;
    // A slow phone gets a softer picture instead of a jerky one.
    slow = passed > 0.034 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 12 && sharpness > 0.6) {
      sharpness = Math.max(0.6, sharpness * 0.75);
      slow = 0;
      size();
    }
    const gap = wanted - moment;
    moment = Math.abs(gap) < 0.0004 ? wanted : moment + gap * (1 - Math.exp(-passed * 7));
    stir = Math.abs(gap) > 0.002 ? Math.min(1, stir + passed * 2) : Math.max(0, stir - passed / 5);
    speaking += ((speak ? 1 : 0) - speaking) * (1 - Math.exp(-passed * 9));
    if (Math.abs(speaking) < 0.004) speaking = 0;
    draw();
    frame = moment !== wanted || stir > 0 || speaking > 0 ? requestAnimationFrame(tick) : 0;
  }

  function wake() {
    if (still) {
      moment = wanted;
      speaking = speak ? 1 : 0;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        frame = 0;
        draw();
      });
    } else if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    if (box.width === 0) return;
    [width, height] = [box.width, box.height];
    const next = width >= height ? wide : tall;
    if (next !== set || lamps.length === 0) dress(next);
    camera.aspect = width / height;
    const tan = Math.tan(MathUtils.degToRad(set.fov / 2)) * Math.max(1, set.shape / camera.aspect);
    camera.fov = MathUtils.radToDeg(Math.atan(tan) * 2);
    size();
    measure();
    wake();
  }

  return {
    go(m, cut) {
      wanted = m;
      if (cut) moment = m;
      wake();
    },
    around(next) {
      page = next;
      resize();
    },
    say(speaking) {
      speak = speaking;
      wake();
    },
    onPaper({ x, y }) {
      ray.setFromCamera(new Vector2((x / width) * 2 - 1, 1 - (y / height) * 2), camera);
      return ray.intersectObject(kite.layers[0]).length > 0;
    },
    dispose() {
      cancelAnimationFrame(frame);
      free(scene);
      glow.dispose();
      kite.backlight.dispose();
      lens.dispose();
      renderer.dispose();
    },
  };
}

/** Gives back the memory of everything under an object. */
function free(root: Object3D) {
  root.removeFromParent();
  root.traverse((o) => {
    const { geometry, material, shadow } = o as Mesh & PointLight;
    geometry?.dispose();
    shadow?.dispose();
    for (const m of ([] as Material[]).concat(material ?? [])) {
      for (const t of Object.values(m)) if (t instanceof Texture) t.dispose();
      m.dispose();
    }
  });
}
