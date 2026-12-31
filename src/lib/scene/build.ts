import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, DoubleSide, ExtrudeGeometry, Group, LatheGeometry,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, Path, PlaneGeometry, PointLight, Points, PointsMaterial, Shape, ShapeUtils, Sprite, SpriteMaterial,
  SRGBColorSpace, TubeGeometry, CatmullRomCurve3, Vector2, Vector3,
} from "three";
import letters from "./letters.json";

/** Height of a capital letter in letters.json, where a full line is 1000 high. */
const CAP = 639;

/** Turns a line of type into outlines: each letter with its holes. The file only uses M, L, H, V, Q and Z. */
function outlines(path: string) {
  const loops: Path[] = [];
  let loop = new Path();
  let x = 0;
  let y = 0;
  for (const [, op, rest] of path.matchAll(/([MLHVQCZ])([^MLHVQCZ]*)/g)) {
    const n = (rest.match(/-?\d+/g) ?? []).map(Number);
    if (op === "M") {
      loop = new Path();
      loops.push(loop);
      [x, y] = n;
      loop.moveTo(x, y);
    }
    for (let i = op === "M" ? 2 : 0; i < n.length; ) {
      if (op === "H") x = n[i++];
      else if (op === "V") y = n[i++];
      else if (op === "Q") {
        loop.quadraticCurveTo(n[i], n[i + 1], (x = n[i + 2]), (y = n[i + 3]));
        i += 4;
        continue;
      } else if (op === "C") {
        loop.bezierCurveTo(n[i], n[i + 1], n[i + 2], n[i + 3], (x = n[i + 4]), (y = n[i + 5]));
        i += 6;
        continue;
      } else [x, y] = [n[i++], n[i++]];
      loop.lineTo(x, y);
    }
  }
  const sized = loops.map((p) => ({ p, points: p.getPoints(5), area: ShapeUtils.area(p.getPoints(5)) }));
  // The biggest outline is always solid, so whatever turns the same way is solid too.
  const way = Math.sign(sized.reduce((a, b) => (Math.abs(b.area) > Math.abs(a.area) ? b : a)).area);
  const solid = sized.filter((l) => Math.sign(l.area) === way).map((l) => ({ ...l, shape: new Shape(l.points) }));
  for (const hole of sized.filter((l) => Math.sign(l.area) !== way)) {
    const home = solid.filter((s) => inside(hole.points[0], s.points)).sort((a, b) => Math.abs(a.area) - Math.abs(b.area))[0];
    home?.shape.holes.push(new Path(hole.points));
  }
  return solid.map((s) => s.shape);
}

function inside(p: Vector2, loop: Vector2[]) {
  let hit = false;
  for (let i = 0, j = loop.length - 1; i < loop.length; j = i++) {
    const a = loop[i];
    const b = loop[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) hit = !hit;
  }
  return hit;
}

/** Solid letters that stand on the ground. One unit is the height of a capital. */
export function standing(key: "read" | "touch" | "hear") {
  const { path, width } = letters[key];
  const geometry = new ExtrudeGeometry(outlines(path), { depth: 170, bevelEnabled: true, bevelSize: 7, bevelThickness: 9, bevelSegments: 2, curveSegments: 5 });
  geometry.scale(1 / CAP, 1 / CAP, 1 / CAP);
  const mesh = new Mesh(geometry, new MeshStandardMaterial({ color: "#e9dfcf", roughness: 0.62 }));
  mesh.castShadow = mesh.receiveShadow = true;
  return { mesh, width: width / CAP };
}

/* The kite. Its corners, in hundredths of a unit, are those of the logo. */
const TOP = 1.05;
const SIDE = 0.86;
const BOTTOM = 1.2;
const half = (y: number) => SIDE * (y > 0 ? 1 - y / TOP : 1 + y / BOTTOM);
/** Paper bends back a little on both sides of the spine. */
const bend = (x: number) => -0.16 * x * x;

function sheet() {
  const rows = 28;
  const columns = 16;
  const at: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let r = 0; r <= rows; r++) {
    const y = TOP - (r / rows) * (TOP + BOTTOM);
    for (let c = 0; c <= columns; c++) {
      const x = ((c / columns) * 2 - 1) * Math.max(half(y), 0);
      at.push(x, y, bend(x));
      uv.push((x + SIDE) / (2 * SIDE), (y + BOTTOM) / (TOP + BOTTOM));
      if (r < rows && c < columns) {
        const a = r * (columns + 1) + c;
        index.push(a, a + columns + 1, a + 1, a + 1, a + columns + 1, a + columns + 2);
      }
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(at), 3));
  g.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

const W = 768;
const H = Math.round((W * (TOP + BOTTOM)) / (2 * SIDE));
const px = (x: number) => ((x + SIDE) / (2 * SIDE)) * W;
const py = (y: number) => ((TOP - y) / (TOP + BOTTOM)) * H;

/** Always the same speckles, so the still pictures match the scene. */
function dice(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

/** Draws one sheet of tissue paper: its colours, its fibres and its word. */
function paint(top: string, bottom: string, ink: string, word: "bonjour" | "sound" | "hello", size: number, seed: number) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext("2d")!;
  c.fillStyle = bottom;
  c.fillRect(0, 0, W, H);
  c.fillStyle = top;
  c.fillRect(0, 0, W, py(0));
  const random = dice(seed);
  for (let i = 0; i < 900; i++) {
    const x = random() * W;
    const y = random() * H;
    const a = random() * 6.3;
    const l = 8 + random() * 34;
    c.strokeStyle = i % 2 ? "rgb(255 255 255 / .13)" : "rgb(30 10 0 / .1)";
    c.lineWidth = 0.6 + random();
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + 0.6) * l * 1.6, y + Math.sin(a + 0.6) * l * 1.6);
    c.stroke();
  }
  // The folded edge, twice as thick.
  c.strokeStyle = "rgb(40 10 0 / .28)";
  c.lineWidth = 26;
  c.beginPath();
  c.moveTo(px(0), py(TOP));
  c.lineTo(px(SIDE), py(0));
  c.lineTo(px(0), py(-BOTTOM));
  c.lineTo(px(-SIDE), py(0));
  c.closePath();
  c.stroke();
  const { path, width } = letters[word];
  const scale = (size * W) / width;
  c.save();
  c.translate((W - width * scale) / 2, py(0) + 330 * scale + 40);
  c.scale(scale, -scale);
  c.fillStyle = ink;
  c.fill(new Path2D(path));
  c.restore();
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

/** The lamp behind the kite shines through the paper, and the bamboo shows as shadows. */
function backlight() {
  const canvas = document.createElement("canvas");
  canvas.width = W / 2;
  canvas.height = Math.round(H / 2);
  const c = canvas.getContext("2d")!;
  c.scale(0.5, 0.5);
  const glow = c.createRadialGradient(px(0.05), py(-0.25), 20, px(0), py(-0.1), H * 0.55);
  glow.addColorStop(0, "#ffffff");
  glow.addColorStop(0.35, "#b9b1a4");
  glow.addColorStop(1, "#2b2622");
  c.fillStyle = glow;
  c.fillRect(0, 0, W, H);
  c.filter = "blur(3px)";
  c.strokeStyle = "rgb(20 8 0 / .75)";
  c.lineWidth = 13;
  c.beginPath();
  c.moveTo(px(0), py(TOP));
  c.lineTo(px(0), py(-BOTTOM));
  c.moveTo(px(-SIDE), py(0));
  c.quadraticCurveTo(px(0), py(0.86), px(SIDE), py(0));
  c.stroke();
  return new CanvasTexture(canvas);
}

function tube(points: Vector3[], radius: number, material: MeshStandardMaterial) {
  const mesh = new Mesh(new TubeGeometry(new CatmullRomCurve3(points), 40, radius, 6), material);
  mesh.castShadow = true;
  return mesh;
}

export type Kite = {
  group: Group;
  /** Front to back: the French, its sound, its meaning, and the frame that carries the string. */
  layers: Group[];
  papers: MeshStandardMaterial[];
  /** The frame and its threads. */
  wood: MeshStandardMaterial[];
  /** The long string to the ground. */
  string: Mesh;
  /** The light that comes through the papers. */
  backlight: CanvasTexture;
};

export function makeKite(): Kite {
  const geometry = sheet();
  const light = backlight();
  const faces: [top: string, bottom: string, ink: string, word: "bonjour" | "sound" | "hello", size: number, lamp: string][] = [
    ["#f9b233", "#d0182f", "#fff6e6", "bonjour", 0.74, "1., .74, .46"],
    ["#f6ead6", "#f6ead6", "#2a2018", "sound", 0.76, "1., .8, .55"],
    ["#4d9fe8", "#2f7fd0", "#ffffff", "hello", 0.56, ".72, .86, 1."],
  ];
  const papers = faces.map(([top, bottom, ink, word, size], i) => {
    const map = paint(top, bottom, ink, word, size, 11 + i * 7);
    return new MeshStandardMaterial({ map, emissiveMap: map, emissive: new Color("#ffffff"), emissiveIntensity: 0, roughness: 0.9, side: DoubleSide });
  });
  // Light that comes through is coloured by the paper, then dimmed by what stands behind it.
  papers.forEach((m, i) => {
    m.onBeforeCompile = (shader) => {
      shader.uniforms.backlight = { value: light };
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform sampler2D backlight;")
        .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\ntotalEmissiveRadiance *= texture2D(backlight, vEmissiveMapUv).rgb * vec3(${faces[i][5]});`);
    };
    m.customProgramCacheKey = () => faces[i][5];
  });
  const layers = papers.map((m) => {
    const mesh = new Mesh(geometry, m);
    mesh.castShadow = true;
    return new Group().add(mesh);
  });

  const bamboo = new MeshStandardMaterial({ color: "#c99a5b", emissive: "#a8672a", emissiveIntensity: 0, roughness: 0.55 });
  const thread = new MeshStandardMaterial({ color: "#f3e6cf", emissive: "#c79a63", emissiveIntensity: 0, roughness: 0.8 });
  const frame = new Group();
  frame.add(tube([new Vector3(0, TOP, 0), new Vector3(0, 0, 0.01), new Vector3(0, -BOTTOM, 0)], 0.02, bamboo));
  frame.add(tube([-1, -0.5, 0, 0.5, 1].map((t) => new Vector3(t * SIDE, 0.43 * (1 - t * t), bend(t * SIDE) + 0.01)), 0.015, bamboo));
  const corners = [new Vector3(0, TOP, 0), new Vector3(SIDE, 0, bend(SIDE)), new Vector3(0, -BOTTOM, 0), new Vector3(-SIDE, 0, bend(SIDE))];
  corners.forEach((a, i) => {
    const b = corners[(i + 1) % 4];
    frame.add(tube([a, a.clone().lerp(b, 0.5), b], 0.006, thread));
  });
  // The string leaves from two knots on the spine.
  const hold = new Vector3(0.05, -0.5, -0.62);
  frame.add(tube([new Vector3(0, 0.42, 0), hold], 0.006, thread), tube([new Vector3(0, -0.7, 0), hold], 0.006, thread));
  const string = tube([hold, new Vector3(0.5, -0.86, -1.2), new Vector3(1.4, -1.06, -2.4), new Vector3(3.6, -1.1, -4.6)], 0.006, thread);
  frame.add(string);
  layers.push(frame);

  const group = new Group().add(...layers);
  return { group, layers, papers, wood: [bamboo, thread], string, backlight: light };
}

/** An oil lamp: a clay bowl, a flame, and the glow around it. */
export function makeLamp(glow: CanvasTexture, power: number, reach: number) {
  const lamp = new Group();
  const bowl = new Mesh(
    new LatheGeometry([[0, 0], [0.11, 0], [0.13, 0.02], [0.2, 0.1], [0.215, 0.14], [0.195, 0.14], [0.17, 0.1], [0, 0.08]].map(([x, y]) => new Vector2(x, y)), 28),
    new MeshStandardMaterial({ color: "#9c4a26", roughness: 0.8, side: DoubleSide }),
  );
  bowl.castShadow = bowl.receiveShadow = true;
  const flame = new Mesh(
    new LatheGeometry([[0, 0], [0.022, 0.02], [0.036, 0.06], [0.03, 0.11], [0.014, 0.17], [0, 0.23]].map(([x, y]) => new Vector2(x, y)), 14),
    new MeshBasicMaterial({ color: new Color(9, 4.6, 1.3) }),
  );
  flame.position.y = 0.12;
  const halo = new Sprite(new SpriteMaterial({ map: glow, color: new Color(0.5, 0.21, 0.06), blending: AdditiveBlending, depthWrite: false, transparent: true }));
  halo.scale.setScalar(1.5);
  halo.position.y = 0.24;
  const light = new PointLight("#ff9a3d", power, reach, 1.8);
  light.position.y = 0.42;
  lamp.add(bowl, flame, halo, light);
  return { lamp, flame, light };
}

export function glowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const c = canvas.getContext("2d")!;
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgb(255 255 255 / 1)");
  g.addColorStop(0.18, "rgb(255 255 255 / .38)");
  g.addColorStop(0.5, "rgb(255 255 255 / .08)");
  g.addColorStop(1, "rgb(255 255 255 / 0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  return new CanvasTexture(canvas);
}

/** Dark earth with a rough grain that only the lamps bring out. */
export function makeGround() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const c = canvas.getContext("2d")!;
  const random = dice(5);
  const image = c.createImageData(256, 256);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = 150 + random() * 90;
    image.data.set([v, v, v, 255], i);
  }
  c.putImageData(image, 0, 0);
  const grain = new CanvasTexture(canvas);
  grain.wrapS = grain.wrapT = 1000;
  grain.repeat.set(26, 26);
  grain.anisotropy = 4;
  const ground = new Mesh(new PlaneGeometry(90, 90), new MeshStandardMaterial({ color: "#3a332f", roughness: 0.95, bumpMap: grain, bumpScale: 1.2, map: grain }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  return ground;
}

/** The lights of the valley, far away. Out of focus they become discs. */
export function makeValley(glow: CanvasTexture) {
  const random = dice(29);
  const at: number[] = [];
  const colour: number[] = [];
  for (let i = 0; i < 170; i++) {
    const x = (random() * 2 - 1) * 34;
    at.push(x, 0.5 + random() ** 2 * 3.4 + Math.sin(x * 0.22) * 0.5, -27 - random() * 9);
    const heat = random();
    const power = 3 + random() ** 3 * 16;
    colour.push(power, power * (0.45 + heat * 0.35), power * (0.12 + heat * 0.42));
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(at), 3));
  g.setAttribute("color", new BufferAttribute(new Float32Array(colour), 3));
  return new Points(g, new PointsMaterial({ fog: false, size: 0.5, map: glow, vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending }));
}

/** Two ridges against the sky, the nearer one darker. */
export function makeHills() {
  const hills = new Group();
  // The town below warms the bottom of the sky.
  const canvas = document.createElement("canvas");
  canvas.width = 2;
  canvas.height = 256;
  const c = canvas.getContext("2d")!;
  const dusk = c.createLinearGradient(0, 256, 0, 0);
  dusk.addColorStop(0, "#3a2a33");
  dusk.addColorStop(0.16, "#222a47");
  dusk.addColorStop(0.42, "#0f1730");
  dusk.addColorStop(1, "#05080f");
  c.fillStyle = dusk;
  c.fillRect(0, 0, 2, 256);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  const sky = new Mesh(new PlaneGeometry(160, 34), new MeshBasicMaterial({ map, fog: false }));
  sky.position.set(0, 16, -42);
  hills.add(sky);
  for (const [z, height, colour, seed] of [[-38, 7, "#070b17", 1.3], [-25, 1.9, "#030509", 4.1]] as const) {
    const shape = new Shape();
    shape.moveTo(-60, -3);
    for (let x = -60; x <= 60; x += 1.5) {
      shape.lineTo(x, height * (0.55 + 0.26 * Math.sin(x * 0.11 + seed) + 0.13 * Math.sin(x * 0.29 + seed * 2) + 0.06 * Math.sin(x * 0.83)));
    }
    shape.lineTo(60, -3);
    const g = new ExtrudeGeometry(shape, { depth: 0.01, bevelEnabled: false });
    const ridge = new Mesh(g, new MeshBasicMaterial({ color: colour, fog: false }));
    ridge.position.z = z;
    hills.add(ridge);
  }
  return hills;
}
