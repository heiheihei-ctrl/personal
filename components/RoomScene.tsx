import { useEffect, useRef } from 'react';
import type { Project } from '../types';
import type { Room } from './galleryRooms';

export interface SceneView {
  room?: Room;
  selected?: Project;
}

export interface SceneControls {
  onRoom: (room: Room) => void;
  onExhibit: (project: Project) => void;
  onReady: (ready: boolean) => void;
}

export default function RoomScene({ view, controls }: { view: SceneView; controls: SceneControls }) {
  const host = useRef<HTMLDivElement>(null);
  const current = useRef({ view, controls });
  const update = useRef<(view: SceneView) => void>(undefined);
  current.current = { view, controls };

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let cancelled = false;
    let clean: (() => void) | undefined;
    void import('./galleryEngine').then(({ mountGallery }) => {
      if (cancelled) return;
      const instance = mountGallery(element, current.current.view, {
        onRoom: (room) => current.current.controls.onRoom(room),
        onExhibit: (project) => current.current.controls.onExhibit(project),
        onReady: (ready) => current.current.controls.onReady(ready),
      });
      clean = instance.dispose;
      update.current = instance.update;
    }).catch(() => {
      if (!cancelled) current.current.controls.onReady(false);
    });
    return () => {
      cancelled = true;
      clean?.();
      update.current = undefined;
    };
  }, []);

  useEffect(() => { update.current?.(view); }, [view.room, view.selected]);

  return <div ref={host} className="gallery-stage-canvas" aria-hidden="true" />;
}
