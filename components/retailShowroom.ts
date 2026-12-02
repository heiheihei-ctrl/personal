import {
  BufferGeometry, CanvasTexture, DirectionalLight, DoubleSide, Float32BufferAttribute,
  Group, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, Path, PlaneGeometry,
  RepeatWrapping, Scene, Shape, ShapeGeometry, Vector3,
} from 'three';

const radius = 13;
const step = 0.365;
const halfBay = radius * Math.sin(step / 2);
const apothem = radius * Math.cos(step / 2);
const wallHeight = 5.5;
type Keep = <T extends { dispose: () => void }>(resource: T) => T;

export function retailOverviewDistance(count: number, aspect: number, fov: number) {
  const wallEdge = count * step / 2;
  const horizontalSlope = Math.tan(fov * Math.PI / 360) * aspect;
  return Math.max(10.5, radius * (Math.sin(wallEdge) / (horizontalSlope * 0.9) - Math.cos(wallEdge)));
}

export function retailBay(index: number, count: number) {
  const lead = index === 0;
  const slot = lead ? Math.floor((count - 1) / 2)
    : index % 2 ? Math.floor((count - 1) / 2) + (index + 1) / 2
      : Math.floor((count - 1) / 2) - index / 2;
  const angle = (slot - (count - 1) / 2) * step;
  const width = lead ? 4.06 : 3.62;
  return {
    angle, width, height: width / 1.67, y: lead ? 2.75 : 2.58,
    x: apothem * Math.sin(angle), z: -apothem * Math.cos(angle),
  };
}

function rectangle(path: Path, left: number, bottom: number, right: number, top: number) {
  path.moveTo(left, bottom);
  path.lineTo(right, bottom);
  path.lineTo(right, top);
  path.lineTo(left, top);
  path.closePath();
}

function makeFloor(keep: Keep, scene: Scene) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d');
  const material = keep(new MeshStandardMaterial({ color: '#343a36', roughness: 0.88 }));
  if (context) {
    const pixels = context.createImageData(canvas.width, canvas.height);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const grain = 198 + ((Math.imul(i + 1, 2654435761) >>> 24) % 42);
      pixels.data.set([grain, grain, grain, 255], i);
    }
    context.putImageData(pixels, 0, 0);
    const texture = keep(new CanvasTexture(canvas));
    texture.wrapS = texture.wrapT = RepeatWrapping;
    texture.repeat.set(30, 26);
    material.map = texture;
  }
  const floor = new Mesh(keep(new PlaneGeometry(72, 130)), material);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -0.02, -7);
  scene.add(floor);
}

function addBand(keep: Keep, scene: Scene, count: number, options: {
  y: number; height: number; inset: number; color: string;
}) {
  const { y, height, inset, color } = options;
  const vertices: number[] = [];
  for (let slot = 0; slot <= count; slot++) {
    const angle = (slot - count / 2) * step;
    const x = (radius - inset) * Math.sin(angle);
    const z = -(radius - inset) * Math.cos(angle);
    vertices.push(x, y, z, x, y + height, z);
  }
  const geometry = keep(new BufferGeometry());
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3));
  geometry.setIndex(Array.from({ length: count }, (_, index) => {
    const base = index * 2;
    return [base, base + 2, base + 1, base + 1, base + 2, base + 3];
  }).flat());
  scene.add(new Mesh(geometry, keep(new MeshBasicMaterial({ color, side: DoubleSide }))));
}

export function buildRetailShowroom(options: {
  scene: Scene; count: number; accent: string; keep: Keep;
}) {
  const { scene, count, accent, keep } = options;
  makeFloor(keep, scene);
  scene.add(new HemisphereLight('#e4f2e9', '#303731', 1.7));
  const key = new DirectionalLight('#eef7ea', 2.0);
  key.position.set(-4, 9, 3);
  scene.add(key);
  addBand(keep, scene, count, { y: wallHeight, height: 0.48, inset: 0.10, color: '#222c28' });
  addBand(keep, scene, count, { y: 4.78, height: 0.065, inset: 0.06, color: accent });
  addBand(keep, scene, count, { y: 0.08, height: 0.20, inset: 0.05, color: '#131b18' });
  const wall = keep(new MeshStandardMaterial({ color: '#303c36', roughness: 0.76 }));
  const recess = keep(new MeshBasicMaterial({ color: '#111917', side: DoubleSide }));
  return Array.from({ length: count }, (_, index) => {
    const bay = retailBay(index, count);
    const wallSection = new Group();
    wallSection.position.set(bay.x, 0, bay.z);
    wallSection.rotation.y = -bay.angle;
    scene.add(wallSection);
    const face = new Shape();
    rectangle(face, -halfBay, 0, halfBay, wallHeight);
    const opening = new Path();
    const halfWidth = bay.width / 2 + 0.12;
    const halfHeight = bay.height / 2 + 0.12;
    rectangle(opening, -halfWidth, bay.y - halfHeight, halfWidth, bay.y + halfHeight);
    face.holes.push(opening);
    wallSection.add(new Mesh(keep(new ShapeGeometry(face)), wall));
    const backing = new Mesh(
      keep(new PlaneGeometry(halfWidth * 2 + 0.16, halfHeight * 2 + 0.16)), recess,
    );
    backing.position.set(0, bay.y, -0.16);
    wallSection.add(backing);
    const highlight = new Mesh(
      keep(new PlaneGeometry(bay.width, 0.038)),
      keep(new MeshBasicMaterial({ color: accent })),
    );
    highlight.position.set(0, bay.y - halfHeight + 0.035, 0.008);
    highlight.visible = false;
    wallSection.add(highlight);
    const position = new Vector3(bay.x, bay.y, bay.z);
    position.addScaledVector(new Vector3(-Math.sin(bay.angle), 0, Math.cos(bay.angle)), -0.09);
    return { ...bay, position, highlight };
  });
}
