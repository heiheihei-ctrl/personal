import { AmbientLight, Color, DirectionalLight, Group, Mesh, Texture, Vector3 } from 'three';
import type { Scene } from 'three';
import galleryUrl from '../assets/vr-exhibition-gallery-baked.usdz?url';

type Keep = <T extends { dispose: () => void }>(resource: T) => T;

// The source room opens along +X, with its exhibit wall at X = -7.325.
const roomScale = 0.45;
const roomOffset = -6.8;
const exhibitWall = -7.325 * roomScale + roomOffset;
export const retailWidth = 3.5;

export function retailDisplay(index: number, count: number) {
  const columns = 3;
  const row = Math.floor(index / columns);
  const rowSize = Math.min(columns, count - row * columns);
  const column = index % columns - (rowSize - 1) / 2;
  return new Vector3(column * 4.3, 4.35 - row * 2.5, exhibitWall + 0.09);
}

export function retailOverview(aspect: number) {
  const depth = aspect < 1 ? 10 : 6.4;
  const needed = 2 * Math.atan(6.6 / ((depth - exhibitWall) * aspect)) * 180 / Math.PI;
  return { depth, fov: Math.max(44, needed), aim: new Vector3(0, 3.05, exhibitWall) };
}

export function lightRetailShowroom(scene: Scene) {
  scene.background = new Color('#e2e3e7');
  scene.add(new AmbientLight('#ffffff', 1.75));
  const light = new DirectionalLight('#ffffff', 0.65);
  light.position.set(3, 5, 5);
  scene.add(light);
}

export async function loadRetailShowroom(keep: Keep) {
  const { USDLoader } = await import('three/addons/loaders/USDLoader.js');
  const model = await new USDLoader().loadAsync(galleryUrl);
  // Preserve the loader's stage-unit conversion inside the room transform.
  const room = new Group();
  room.add(model);
  room.rotation.y = -Math.PI / 2;
  room.scale.setScalar(roomScale);
  room.position.z = roomOffset;
  room.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    keep(object.geometry);
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of materials) {
      keep(material);
      for (const value of Object.values(material)) {
        if (value instanceof Texture) keep(value);
      }
    }
  });
  return room;
}
