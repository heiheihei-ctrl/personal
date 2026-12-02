import { useRef, useState, type CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useI18n, useLocalizedProject } from '../i18n';
import type { Project } from '../types';
import { projects, rooms, type Room } from './galleryRooms';
import RoomScene from './RoomScene';
import './Gallery.css';

function ExhibitButton({ project, active, onSelect }: { project: Project; active: boolean; onSelect: () => void }) {
  const item = useLocalizedProject(project);
  return (
    <button type="button" className="gallery-stage-option" aria-pressed={active} onClick={onSelect}>
      {item.title}
    </button>
  );
}

function ExhibitDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  const item = useLocalizedProject(project);
  const { m, lang } = useI18n();
  return (
    <aside className="gallery-inspection">
      <div>
        <h2>{item.title}</h2>
        <p>{item.summary.problem}</p>
      </div>
      <div className="gallery-actions">
        <button type="button" className="gallery-quiet" onClick={onClose}>{lang === 'zh' ? '返回展厅' : 'Room overview'}</button>
        <Link className="gallery-primary" to={'/project/' + item.id}>{m.card.view} ↗</Link>
        {item.link && item.link !== '#' && (
          <a className="gallery-quiet" href={item.link} target="_blank" rel="noopener noreferrer">
            {m.card.projectLink} ↗
          </a>
        )}
      </div>
    </aside>
  );
}

export default function Gallery() {
  const { lang, m } = useI18n();
  const zh = lang === 'zh';
  const [params, setParams] = useSearchParams();
  const [ready, setReady] = useState(false);
  const room = rooms.find(({ id }) => id === params.get('room'));
  const selected = room?.exhibits.find(({ id }) => id === params.get('work'));
  const heading = useRef<HTMLHeadingElement>(null);
  const stage = useRef<HTMLElement>(null);
  const roomName = (entry: Room) => zh ? entry.name : entry.en;
  const listUrl = room ? '/?view=list&category=' + room.id : '/?view=list';

  const show = (nextRoom?: Room, project?: Project) => {
    const next = new URLSearchParams();
    if (nextRoom) next.set('room', nextRoom.id);
    if (project) next.set('work', project.id);
    setParams(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      stage.current?.scrollIntoView({ block: 'start' });
    });
  };

  return (
    <div className="gallery">
      <section className="gallery-hero" hidden={Boolean(room)}>
        <div className="gallery-hero-inner">
          <p className="gallery-kicker"><span /> {zh ? '钱盈熠 · 全栈开发 / 设计' : 'Yingyi Qian · Development / Design'}</p>
          <h1>{zh ? <>数字<span>作品展</span></> : <>Digital<br /><span>Gallery</span></>}</h1>
          <p className="gallery-intro">{zh ? '从独立站到移动应用，走进六个展厅，探索我设计与开发的数字产品。' : 'Explore six rooms of my design and development work, from storefronts to mobile apps.'}</p>
          <div className="gallery-actions">
            <button className="gallery-primary" type="button" onClick={() => {
              heading.current?.focus({ preventScroll: true });
              stage.current?.scrollIntoView({
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
              });
            }}>{zh ? '探索展厅' : 'Explore rooms'} ↓</button>
            <Link to={listUrl} className="gallery-quiet">{zh ? '作品列表' : 'Project index'} ↗</Link>
          </div>
        </div>
      </section>
      <section ref={stage} className="gallery-directory"
        style={{ '--room-color': room?.color ?? '#c5fa68' } as CSSProperties}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && room) show(selected ? room : undefined);
        }}
      >
        <div className="gallery-stage-heading">
          <div>
            {room && <button type="button" className="gallery-quiet" onClick={() => show()}>{zh ? '← 返回大厅' : '← Gallery lobby'}</button>}
            <h2 ref={heading} tabIndex={-1}>{room ? roomName(room) : zh ? '选择展厅' : 'Explore the rooms'}</h2>
          </div>
          <Link to={listUrl} className="gallery-quiet">{zh ? '作品列表' : 'Project index'} ↗</Link>
        </div>
        <div className="gallery-stage" data-ready={ready} data-room={Boolean(room)}>
          <RoomScene view={{ room, selected }} controls={{
            onRoom: (entry) => show(entry),
            onExhibit: (project) => room && show(room, project),
            onReady: setReady,
          }} />
          {!ready && (
            <div className="gallery-stage-fallback">
              {room ? room.exhibits.map((project) => (
                <button type="button" key={project.id} onClick={() => show(room, project)}>
                  <img src={project.images[0]} alt="" loading="lazy" />
                  <span>{project.title}</span>
                </button>
              )) : rooms.map((entry) => (
                <button type="button" key={entry.id} onClick={() => show(entry)}>
                  <img src={entry.exhibits[0]?.images[0]} alt="" loading="lazy" />
                  <span>{roomName(entry)}</span>
                </button>
              ))}
            </div>
          )}
          {selected && ready && <ExhibitDetail project={selected} onClose={() => show(room)} />}
        </div>
        {selected && !ready && <ExhibitDetail project={selected} onClose={() => show(room)} />}
        <div className="gallery-stage-controls">
          <p>{room
            ? ready && (selected
              ? zh ? '拖动环顾' : 'Drag to look around'
              : zh ? '拖动环顾 · 点击展品聚焦' : 'Drag to look around · Select an exhibit to focus')
            : zh ? `打开任意传送门 · ${projects.length} 件作品` : `Choose a portal · ${projects.length} projects`}</p>
          <div className="gallery-stage-options">
            {room ? room.exhibits.map((project) => (
              <ExhibitButton key={project.id} project={project} active={project === selected} onSelect={() => show(room, project)} />
            )) : rooms.map((entry) => (
              <button type="button" className="gallery-stage-option" key={entry.id} onClick={() => show(entry)}>
                <span style={{ backgroundColor: entry.color }} aria-hidden="true" />{m.categories[entry.category]}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
