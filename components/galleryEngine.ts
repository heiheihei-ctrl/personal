import {
  BoxGeometry, CanvasTexture, Color, Fog, GridHelper, Group, LinearFilter, Mesh, MeshBasicMaterial,
  PerspectiveCamera, PlaneGeometry, Raycaster, Scene, SRGBColorSpace, TextureLoader,
  Vector2, Vector3, WebGLRenderer, WebGLRenderTarget,
} from 'three';
import { rooms } from './galleryRooms';
import type { Room } from './galleryRooms';
import type { SceneControls, SceneView } from './RoomScene';
import {
  lightRetailShowroom, loadRetailShowroom, retailDisplay, retailOverview, retailWidth,
} from './retailShowroom';

const ink = '#090e0c';

export function mountGallery(host: HTMLElement, initial: SceneView, controls: SceneControls) {
  const renderer = new WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  host.append(renderer.domElement);

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const camera = new PerspectiveCamera(44, 1, 0.05, 80);
  const previewCamera = new PerspectiveCamera(52, 1.45, 0.05, 65);
  const ray = new Raycaster();
  const cursor = new Vector2();
  const loader = new TextureLoader();
  const resources = new Set<{ dispose: () => void }>();
  let disposed = false;
  let frame = 0;
  let compact = false;
  const keep = <T extends { dispose: () => void }>(resource: T): T => {
    resources.add(resource);
    return resource;
  };

  const box = (parent: Group | Scene, w: number, h: number, d: number, color: string, x: number, y: number, z: number) => {
    const mesh = new Mesh(keep(new BoxGeometry(w, h, d)), keep(new MeshBasicMaterial({ color })));
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  const makeSpace = (accent: string, background: string) => {
    const scene = new Scene();
    scene.background = new Color(background);
    scene.fog = new Fog(background, 13, 43);
    box(scene, 54, 0.1, 70, '#141d18', 0, -0.1, -10);
    const floor = keep(new GridHelper(58, 48, accent, '#34423a'));
    floor.position.set(0, -0.045, -10);
    floor.material.transparent = true;
    floor.material.opacity = 0.38;
    scene.add(floor);
    return scene;
  };

  const lobby = makeSpace('#a3c47c', ink);
  const renderRoom = (room: Room) => {
    const retail = room.id === 'shopify';
    const scene = retail ? new Scene() : makeSpace(room.color, '#101815');
    if (retail) lightRetailShowroom(scene);
    const panels = room.exhibits.map((project, index) => {
      const single = room.exhibits.length === 1;
      const lane = index % 2 === 0 ? -1 : 1;
      const row = Math.floor(index / 2);
      const display = new Group();
      const lanes = [3.2, 1.6, 3.5];
      const heights = [2.0, 3.7, 5.25];
      const depth = -2 - row * 3.8;
      display.position.set(single ? 0 : lane * lanes[row], heights[row] + (index % 2) * 0.26, depth);
      display.rotation.y = single ? 0 : -lane * (0.25 + row * 0.05);
      const width = retail ? retailWidth : single ? 4.8 : 3.34;
      const height = width / 1.67;
      if (retail) {
        display.position.copy(retailDisplay(index, room.exhibits.length));
        display.rotation.y = 0;
      } else {
        box(display, width + 0.12, height + 0.12, 0.14, room.color, 0, 0, -0.07);
      }
      const trim = retail
        ? box(display, width + 0.08, height + 0.08, 0.06, '#252929', 0, 0, -0.025)
        : undefined;
      const material = keep(new MeshBasicMaterial({ color: '#263b2c' }));
      const artwork = new Mesh(keep(new PlaneGeometry(width, height)), material);
      artwork.position.z = 0.015;
      display.add(artwork);
      scene.add(display);
      return {
        project, display, material, artwork, trim,
        y: display.position.y, rest: display.quaternion.clone(), requested: false,
      };
    });
    for (const z of retail ? [] : [6, -3, -9, -15, -21]) {
      for (const x of [-6.4, 6.4]) {
        box(scene, 0.62, 7, 0.68, '#26352d', x, 3.5, z);
        box(scene, 0.04, 6.5, 0.06, room.color, x - Math.sign(x) * 0.2, 3.2, z + 0.36);
      }
      box(scene, 13.2, 0.38, 0.68, '#26352d', 0, 6.9, z);
      box(scene, 12.2, 0.04, 0.06, room.color, 0, 6.68, z + 0.36);
    }
    const target = keep(new WebGLRenderTarget(288, 198, { minFilter: LinearFilter, depthBuffer: true }));
    return { room, scene, panels, target, retail, dirty: true };
  };

  const spaces = rooms.map(renderRoom);
  const sweepDuration = 700;
  const sweepWidth = 3.49;
  const sweepHeight = 2.43;
  const sweepLength = 2 * (sweepWidth + sweepHeight);
  const portals = spaces.map((space) => {
    const group = new Group();
    box(group, 3.58, 2.53, 0.34, '#29372e', 0, 0, -0.19);
    box(group, 3.51, 2.45, 0.065, space.room.color, 0, 0, -0.04);
    const portalMix = { value: 0 };
    const viewport = { value: new Vector2(1, 1) };
    const portalMaterial = keep(new MeshBasicMaterial({ map: space.target.texture, toneMapped: false }));
    portalMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.portalMix = portalMix;
      shader.uniforms.portalViewport = viewport;
      shader.fragmentShader = 'uniform float portalMix;\nuniform vec2 portalViewport;\n' +
        shader.fragmentShader.replace('#include <map_fragment>',
          'diffuseColor *= texture2D(map, mix(vMapUv, gl_FragCoord.xy / portalViewport, portalMix));');
    };
    const surface = new Mesh(keep(new PlaneGeometry(3.4, 2.34)), portalMaterial);
    group.add(surface);
    const label = document.createElement('canvas');
    label.width = 384;
    label.height = 48;
    const context = label.getContext('2d');
    if (context) {
      context.fillStyle = '#111a15';
      context.fillRect(0, 0, label.width, label.height);
      context.fillStyle = space.room.color;
      context.font = '600 24px system-ui';
      context.textBaseline = 'middle';
      context.fillText(space.room.category.toUpperCase(), 14, 25);
      context.textAlign = 'right';
      context.fillText('↗', label.width - 14, 25);
      const texture = keep(new CanvasTexture(label));
      texture.colorSpace = SRGBColorSpace;
      const plaque = new Mesh(keep(new PlaneGeometry(3.4, 0.42)), keep(new MeshBasicMaterial({ map: texture })));
      plaque.position.set(0, -0.95, 0.02);
      group.add(plaque);
    }
    lobby.add(group);
    return { ...space, space, group, surface, portalMix, viewport };
  });

  const start = new Vector3();
  const startAim = new Vector3();
  const target = new Vector3();
  const targetAim = new Vector3();
  const aim = new Vector3();
  const offset = new Vector3();
  let view = initial;
  let active = spaces.find(({ room }) => room === view.room);
  let flying: { started: number; duration: number; enter?: typeof portals[number] } | undefined;
  const runner = box(lobby, 0.37, 0.048, 0.025, '#f4fff0', 0, 0, 0);
  runner.visible = false;
  let hover: typeof portals[number] | undefined;
  let sweepStart = 0;
  let yaw = 0;
  let pitch = 0;
  let retailHover: Mesh | undefined;
  let focusPullback = 0;
  let focusOrigin: { position: Vector3; aim: Vector3 } | undefined;

  function roomOverview(position: Vector3, lookAt: Vector3) {
    if (active?.retail) {
      const overview = retailOverview(camera.aspect);
      position.set(0, 3.4, overview.depth);
      lookAt.copy(overview.aim);
      return;
    }
    position.set(0, compact ? 4.2 : 3.95, compact ? 14.7 : 9.1);
    lookAt.set(0, 3.45, -7);
  }

  const draw = (now: number) => {
    frame = 0;
    let focusBlend = 1 - focusPullback;
    if (flying) {
      const progress = Math.min(1, (now - flying.started) / flying.duration);
      const smooth = progress * progress * (3 - 2 * progress);
      focusBlend *= smooth;
      camera.position.lerpVectors(start, target, smooth);
      aim.lerpVectors(startAim, targetAim, smooth);
      if (flying.enter) {
        const portal = flying.enter;
        portal.portalMix.value = Math.max(0, (progress - 0.54) / 0.46);
        if (portal.portalMix.value > 0) portal.space.dirty = true;
      }
      if (progress === 1) {
        const arriving = flying.enter;
        flying = undefined;
        if (arriving) {
          arriving.portalMix.value = 0;
          arriving.target.setSize(288, 198);
          arriving.space.dirty = true;
          active = arriving.space;
          if (active.retail) roomOverview(camera.position, aim);
          else {
            camera.position.set(0, 3.05, compact ? 16.2 : 11);
            aim.set(0, 3.05, -7);
          }
          moveToView(580);
        }
      }
    }

    if (!active) {
      for (const portal of portals) {
        if (!portal.space.dirty) continue;
        portal.space.dirty = false;
        const crossing = portal.portalMix.value > 0;
        previewCamera.aspect = crossing ? camera.aspect : 1.45;
        previewCamera.fov = crossing ? camera.fov : 52;
        previewCamera.updateProjectionMatrix();
        if (crossing) {
          renderer.getDrawingBufferSize(portal.viewport.value);
          portal.target.setSize(Math.min(900, Math.round(420 * camera.aspect)), 420);
        }
        previewCamera.position.set(0, 3.05, crossing ? compact ? 16.2 : 11 : 7.3);
        if (portal.retail) {
          const overview = retailOverview(previewCamera.aspect);
          previewCamera.fov = overview.fov;
          previewCamera.updateProjectionMatrix();
          previewCamera.position.set(0, 3.4, overview.depth);
          previewCamera.lookAt(overview.aim);
        } else {
          previewCamera.lookAt(0, 3.05, -7);
        }
        if (!crossing) portal.panels.forEach(({ display, material }) => { display.visible = Boolean(material.map); });
        renderer.setRenderTarget(portal.target);
        renderer.render(portal.scene, previewCamera);
        if (!crossing) portal.panels.forEach(({ display }) => { display.visible = true; });
      }
      renderer.setRenderTarget(null);
    }

    if (active) {
      const accent = active.room.color;
      active.panels.forEach((panel, index) => {
        panel.display.position.y = panel.y;
        panel.trim?.material.color.set(
          panel.artwork === retailHover || panel.project === view.selected ? accent : '#252929',
        );
        if (!active?.retail && !motion.matches && !view.selected) {
          panel.display.position.y += Math.sin(now / 630 + index * 1.8) * 0.11;
        }
      });
    }
    const sweepProgress = (now - sweepStart) / sweepDuration;
    runner.visible = Boolean(hover && !active && !flying && !motion.matches && sweepProgress < 1);
    if (runner.visible && hover) {
      const distance = Math.max(0, sweepProgress) * sweepLength;
      const x = sweepWidth / 2;
      const y = sweepHeight / 2;
      const edges = [
        { end: sweepWidth, x: -x, y, dx: 1, dy: 0 },
        { end: sweepWidth + sweepHeight, x, y, dx: 0, dy: -1 },
        { end: 2 * sweepWidth + sweepHeight, x, y: -y, dx: -1, dy: 0 },
        { end: sweepLength, x: -x, y: -y, dx: 0, dy: 1 },
      ];
      const edgeIndex = edges.findIndex(({ end }) => distance < end);
      const edge = edges[Math.max(0, edgeIndex)];
      const along = distance - (edges[edgeIndex - 1]?.end ?? 0);
      runner.position.set(edge.x + edge.dx * along, edge.y + edge.dy * along, 0.035);
      runner.position.add(hover.group.position);
      runner.rotation.z = edge.dx ? 0 : Math.PI / 2;
    }
    offset.set(yaw, pitch, 0).add(aim);
    camera.lookAt(offset);
    active?.panels.forEach((panel) => {
      panel.display.quaternion.copy(panel.rest);
      if (!active?.retail && panel.project === view.selected) {
        panel.display.quaternion.slerp(camera.quaternion, focusBlend);
      }
    });
    renderer.render(active?.scene ?? lobby, camera);
    if (runner.visible || flying || (active && !active.retail && !motion.matches && !view.selected)) requestDraw();
  };

  function requestDraw() {
    if (!disposed && !frame) frame = requestAnimationFrame(draw);
  }

  function load(panel: (typeof spaces)[number]['panels'][number], space: (typeof spaces)[number]) {
    const cover = panel.project.images[0];
    if (panel.requested || !cover) return;
    panel.requested = true;
    keep(loader.load(cover, (texture) => {
      if (disposed) return;
      texture.colorSpace = SRGBColorSpace;
      panel.material.color.set('#ffffff');
      panel.material.map = texture;
      panel.material.needsUpdate = true;
      space.dirty = true;
      requestDraw();
    }));
  }

  function moveToView(duration: number, approachFromCurrentView = false) {
    camera.fov = active?.retail ? retailOverview(camera.aspect).fov : 44;
    camera.updateProjectionMatrix();
    const selected = active?.panels.find(({ project }) => project === view.selected);
    if (selected) {
      targetAim.copy(selected.display.position);
      targetAim.y = selected.y;
      const focusDistance = compact ? 6.3 : 4.65;
      if (approachFromCurrentView && !active?.retail) {
        const distance = camera.position.distanceTo(targetAim);
        // Follow the current line of sight instead of swinging around to the front of the panel.
        const remaining = Math.min(focusDistance, distance * 0.78);
        target.lerpVectors(targetAim, camera.position, distance ? remaining / distance : 1);
      } else {
        target.set(0, 0, focusDistance).applyQuaternion(selected.rest).add(targetAim);
      }
    } else if (active) {
      roomOverview(target, targetAim);
    } else {
      target.set(0, compact ? 4.76 : 3.35, compact ? 14.5 : 11.2);
      targetAim.set(0, compact ? 4.76 : 3.35, 0);
    }
    start.copy(camera.position);
    startAim.copy(aim);
    const animate = !motion.matches && duration > 0;
    flying = animate ? { started: performance.now(), duration } : undefined;
    if (!animate) {
      camera.position.copy(target);
      aim.copy(targetAim);
    }
    requestDraw();
  }

  function update(next: SceneView) {
    if (view.room === next.room && view.selected === next.selected) return;
    if (flying?.enter) {
      flying.enter.portalMix.value = 0;
      flying.enter.target.setSize(288, 198);
      flying.enter.space.dirty = true;
    }
    const entering = !active && portals.find(({ room }) => room === next.room);
    const focusingInRoom = Boolean(active && active.room === next.room && next.selected);
    if (focusingInRoom) {
      aim.x += yaw;
      aim.y += pitch;
    }
    retailHover = undefined;
    view = next;
    focusPullback = 0;
    focusOrigin = undefined;
    hover = undefined;
    host.style.cursor = '';
    yaw = 0;
    pitch = 0;
    const nextSpace = spaces.find(({ room }) => room === next.room);
    nextSpace?.panels.forEach((panel) => load(panel, nextSpace));
    if (entering && !motion.matches) {
      start.copy(camera.position);
      startAim.copy(aim);
      target.copy(entering.group.position);
      target.z += 0.28;
      targetAim.copy(entering.group.position);
      targetAim.z -= 6;
      flying = { started: performance.now(), duration: 740, enter: entering };
      requestDraw();
    } else {
      active = nextSpace;
      moveToView(520, focusingInRoom);
    }
  }

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height) return;
    compact = width / height < 1.22;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    portals.forEach(({ group }, index) => {
      const columns = compact ? 2 : 3;
      const column = index % columns - (columns - 1) / 2;
      group.position.set(column * (compact ? 3.8 : 4.15), (compact ? 7.5 : 4.78) - Math.floor(index / columns) * 2.75, 0);
    });
    renderer.setSize(width, height);
    if (!flying?.enter && focusPullback === 0) moveToView(0);
    requestDraw();
  };

  function pointedAt(event: PointerEvent) {
    const bounds = renderer.domElement.getBoundingClientRect();
    cursor.set((event.clientX - bounds.left) / bounds.width * 2 - 1, 1 - (event.clientY - bounds.top) / bounds.height * 2);
    ray.setFromCamera(cursor, camera);
    const surfaces = active ? active.panels.map(({ artwork }) => artwork) : portals.map(({ surface }) => surface);
    return ray.intersectObjects(surfaces)[0]?.object;
  }

  let origin: {
    x: number; y: number; yaw: number; pitch: number; pullback: number;
    moved: boolean;
  } | undefined;
  const onDown = (event: PointerEvent) => {
    origin = {
      x: event.clientX, y: event.clientY, yaw, pitch, pullback: focusPullback,
      moved: false,
    };
    host.setPointerCapture(event.pointerId);
  };
  const onMove = (event: PointerEvent) => {
    if (active && origin && (origin.moved || Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > 5)) {
      origin.moved = true;
      if (active.retail) {
        retailHover = undefined;
        host.style.cursor = 'grabbing';
      }
      if (view.selected) {
        flying = undefined;
        focusOrigin ??= { position: camera.position.clone(), aim: aim.clone() };
        const travel = Math.hypot(event.clientX - origin.x, event.clientY - origin.y);
        const pullbackTravel = Math.min(130, host.clientWidth * 0.28);
        focusPullback = Math.min(1, Math.max(focusPullback, origin.pullback + travel / pullbackTravel));
        roomOverview(target, targetAim);
        camera.position.lerpVectors(focusOrigin.position, target, focusPullback);
        aim.lerpVectors(focusOrigin.aim, targetAim, focusPullback);
      }
      yaw = Math.max(-3, Math.min(3, origin.yaw + (origin.x - event.clientX) / 55));
      pitch = Math.max(-1.4, Math.min(1.4, origin.pitch + (event.clientY - origin.y) / 85));
      requestDraw();
      return;
    }
    if (active?.retail && !flying) {
      const artwork = active.panels.find((panel) => panel.artwork === pointedAt(event))?.artwork;
      host.style.cursor = artwork ? 'pointer' : 'grab';
      if (retailHover !== artwork) {
        retailHover = artwork;
        requestDraw();
      }
      return;
    }
    if (active || flying) return;
    const current = portals.find(({ surface }) => surface === pointedAt(event));
    host.style.cursor = current ? 'pointer' : '';
    if (current === hover) return;
    hover = current;
    sweepStart = performance.now();
    requestDraw();
  };
  const onUp = (event: PointerEvent) => {
    const click = origin && !origin.moved && !flying;
    origin = undefined;
    if (active?.retail) host.style.cursor = 'grab';
    if (!click) return;
    const object = pointedAt(event);
    const project = active?.panels.find(({ artwork }) => artwork === object)?.project;
    const room = !active && portals.find(({ surface }) => surface === object)?.room;
    if (project) controls.onExhibit(project);
    if (room) controls.onRoom(room);
  };
  const clear = () => { origin = undefined; };
  const clearHover = () => {
    hover = undefined;
    retailHover = undefined;
    host.style.cursor = '';
    requestDraw();
  };

  spaces.forEach((space) => space.panels.slice(0, space === active ? undefined : 2).forEach((panel) => load(panel, space)));
  const retailSpace = spaces.find(({ retail }) => retail);
  if (retailSpace) {
    const modelResources = new Set<{ dispose: () => void }>();
    void loadRetailShowroom((resource) => {
      modelResources.add(resource);
      return resource;
    }).then((model) => {
      if (disposed) {
        modelResources.forEach((resource) => resource.dispose());
        return;
      }
      modelResources.forEach(keep);
      retailSpace.scene.add(model);
      retailSpace.dirty = true;
      requestDraw();
    }).catch((error: unknown) => {
      modelResources.forEach((resource) => resource.dispose());
      if (!disposed) console.error('Could not load the Fab retail showroom model.', error);
    });
  }
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  host.addEventListener('pointerdown', onDown);
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerleave', clearHover);
  host.addEventListener('pointerup', onUp);
  host.addEventListener('lostpointercapture', clear);
  controls.onReady(true);
  renderer.domElement.addEventListener('webglcontextlost', onContextLost);
  function onContextLost() { controls.onReady(false); }

  return {
    update,
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener('pointerdown', onDown);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', clearHover);
      host.removeEventListener('pointerup', onUp);
      host.removeEventListener('lostpointercapture', clear);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      resources.forEach((resource) => resource.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
