import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Gallery from '../components/Gallery';
import { projects, rooms } from '../components/galleryRooms';
import { useFormatDate, useI18n, useLocalizedProject } from '../i18n';
import type { Project } from '../types';

function ProjectIndexEntry({ project }: { project: Project }) {
  const item = useLocalizedProject(project);
  const formatDate = useFormatDate();
  const { m } = useI18n();

  return (
    <li>
      <Link className="gallery-index-entry" to={'/project/' + item.id}>
        <img src={item.images[0]} alt="" loading="lazy" decoding="async" />
        <div>
          <p>{m.categories[item.category]} · {formatDate(item.date)}</p>
          <h2>{item.title}</h2>
        </div>
        <span aria-hidden="true">↗</span>
      </Link>
    </li>
  );
}

export default function Home() {
  const { m, lang } = useI18n();
  const [params, setParams] = useSearchParams();
  const listView = params.get('view') === 'list';

  // The gallery and the index share the same pathname, so the router keeps the
  // old scroll offset. Entering the index should start at the top of the page.
  useEffect(() => {
    if (listView) window.scrollTo(0, 0);
  }, [listView]);

  if (!listView) return <main><Gallery /></main>;

  const category = rooms.find(({ id }) => id === params.get('category'));
  const filtered = category?.exhibits ?? projects;
  const zh = lang === 'zh';

  return (
    <main className="gallery-index max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="gallery-index-heading">
        <div>
          <Link to={category ? '/?room=' + category.id : '/'} className="gallery-quiet">
            ← {category ? zh ? category.name : category.en : zh ? '展馆大厅' : 'Gallery lobby'}
          </Link>
          <h1>{zh ? '作品列表' : 'Project index'}</h1>
        </div>
        <p>{filtered.length} {zh ? '件作品' : 'projects'}</p>
      </div>
      <div className="gallery-stage-options" aria-label={zh ? '作品分类' : 'Project categories'}>
        <button type="button" className="gallery-stage-option" aria-pressed={!category}
          onClick={() => setParams({ view: 'list' })}>{m.categories.all}</button>
        {rooms.map((entry) => (
          <button key={entry.id} type="button" className="gallery-stage-option" aria-pressed={category === entry}
            onClick={() => setParams({ view: 'list', category: entry.id })}>
            {m.categories[entry.category]}
          </button>
        ))}
      </div>
      <ul className="gallery-index-entries">
        {filtered.map((project) => <ProjectIndexEntry key={project.id} project={project} />)}
      </ul>
    </main>
  );
}
