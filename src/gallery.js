'use strict'

const categories = ['Web 应用', 'APP', '小程序', '电商独立站', '互动 H5', 'UI 设计', '创意实验']
const projectsIn = category => projects.filter(p => !category || p.category === category)
const viewed = new Set()
const demos = {
  'packaging-workshop': { mount:mountFoldDemo, alt:'拖动滑杆，看刀版折成纸盒' },
  'hbzdcsm': { mount:mountFoodDemo, alt:'选餐互动演示' }
}
function assets(id) {
  return demos[id] ? [demos[id], ...workMedia[id]] : workMedia[id]
}
function showProject(id, tab = 0) {
  const parent = current()
  if (parent?.name === 'work') remember({selected:id})
  enter('case', {id, category:parent?.category, media:0, tab})
}
function activeProject() {
  return projects.find(item => item.id === current().id)
}
function projectButton(item, compact) {
  const n = categories.indexOf(item.category)
  const cover = workMedia[item.id][0]
  const check = viewed.has(item.id) ? `<span class="seen" title="已看过" role="img" aria-label="已看过">${icon('check')}</span>` : ''
  return `<button class="project group-${n}" data-project="${item.id}">
      <span class="thumb"><img alt="" src="public/${cover.file}">${check}</span>
      <span class="project-name">${item.title}</span>
      ${compact ? '' : `<span class="medium">${demos[item.id] ? '动手试试' : item.stack[0]}</span>`}
    </button>`
}
function directory(category, i) {
  const items = projectsIn(category)
  const photos = items.flatMap(item => workMedia[item.id][0]).slice(0,3)
  return `<button class="directory group-${i}" data-folder="${i}">
    <span class="folder">${photos.map(media => `<i><img alt="" src="public/${media.file}"></i>`).join('')}</span>
    <span>${category}<small>${items.length}</small></span>
  </button>`
}
function drawWork({category,all}) {
  const opened = Boolean(category || all)
  const collection = projectsIn(category)
  panel.innerHTML = `<div class="library">
    <div class="work-head">
      <h2 id="panel-title">${category ? `<button class="circle" data-back aria-label="返回分类">${icon('arrow','back')}</button>${category}` : '作品集'}</h2>
      <div class="switch">
        <button aria-pressed="${!all}" data-library="folders">${icon('grid')}分类</button>
        <button aria-pressed="${!!all}" data-library="all">${icon('list')}全部 ${projects.length}</button>
      </div>
    </div>
    <div class="shelf-grid ${all?'all':''} ${!opened?'folders':''}">
      ${opened ? collection.map(p => projectButton(p,all)).join('') : categories.map(directory).join('')}
    </div>
  </div>`
}
const digits = n => String(n).padStart(2,'0')
function pager(dir, label, attr) {
  return `<button class="circle" aria-label="${label}" title="${label}" data-${attr}="${dir}">${icon('arrow',dir < 0 ? 'back' : '')}</button>`
}
function drawCase(layer) {
  const p = activeProject()
  viewed.add(p.id)
  const selection = projectsIn(layer.category)
  const idx = selection.indexOf(p)
  const parent = state.layers.at(-2)
  const backName = {work:layer.category || '全部作品',about:'关于我',experience:'成长经历',award:'荣誉证书',resume:'个人简历'}
  panel.innerHTML = `<div class="case-detail">
    <div class="case-bar">
      <button class="return" data-back>${icon('arrow','back')}${backName[parent?.name] || (state.scene==='desk' ? '工作室' : '小岛')}</button>
      ${selection.length>1 ? `<div class="neighbors">${pager(-1,'上一个作品','item')}<span>${digits(idx+1)} / ${digits(selection.length)}</span>${pager(1,'下一个作品','item')}</div>` : ''}
    </div>
    <div class="showcase">
      <div class="exhibit"><div class="exhibit-media"></div><div class="media-bar"></div></div>
      <div class="case-info">
        <div class="case-category">${p.category} <span>·</span> ${p.role}</div>
        <h2 id="panel-title">${p.title}</h2>
        ${tagLine(p.stack)}
        ${p.url ? `<a class="demo-link" href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="${p.title} ${p.urlLabel || '在线演示'}（新窗口打开）">${p.urlLabel || '在线演示'} ${icon('up-right')}</a>` : ''}
        ${tabs(['作品介绍','开发细节','项目成果'],layer.tab)}
        <div class="chapter" aria-live="polite"></div>
      </div>
    </div>
  </div>`
  setChapter()
  drawMedia()
}
function setChapter() {
  const item = activeProject()
  const {tab} = current()
  $$('[data-tab]',panel).forEach((button,i) => button.setAttribute('aria-pressed',String(tab===i)))
  $('.chapter').innerHTML = [
    `<p>${item.intro}</p><button class="link" data-open="brief" aria-haspopup="dialog">查看完整介绍 ${icon('arrow')}</button>`,
    `<ol class="implementation">${item.implementation.map(step => `<li>${step}</li>`).join('')}</ol>`,
    `<dl class="results">
      <dt>项目需求</dt><dd>${item.problem}</dd>
      <dt>负责内容</dt><dd>${item.responsibility}</dd>
      <dt>项目成果</dt><dd>${item.outcome}</dd></dl>
      ${item.url ? `<a class="link" href="${item.url}" target="_blank" rel="noopener noreferrer">${item.urlLabel || '访问项目'} ${icon('up-right')}</a>` : ''}`
  ][tab]
}
function openBrief() {
  const item = activeProject()
  const article = $('article', brief)
  $('video',panel)?.pause()
  $('#brief-title').textContent = item.fullTitle
  article.innerHTML = `<p>${item.intro}</p>
    ${item.sections.map(({heading,text,points}) => `<section>
      <h3>${heading}</h3>
      ${text ? `<p>${text}</p>` : ''}
      ${points ? `<ul>${points.map(point => `<li>${point}</li>`).join('')}</ul>` : ''}
    </section>`).join('')}`
  brief.showModal()
  article.scrollTop = 0
}
function switchProject(step) {
  const collection = projectsIn(current().category)
  const index = collection.indexOf(activeProject())
  const newId = collection[(index + step + collection.length) % collection.length].id
  remember({id:newId,media:0,tab:0})
  drawCase(current())
  $(`[data-item="${step}"]`,panel)?.focus({preventScroll:true})
}
function drawMedia() {
  const {id,media} = current()
  const list = assets(id)
  const {mount,file,alt} = list[media]
  const stage = $('.exhibit-media')
  stage.replaceChildren()
  if (mount) {
    const demo = document.createElement('div')
    stage.append(demo)
    mount(demo)
  } else if (file.endsWith('.mp4')) {
    stage.innerHTML = `<video controls playsinline preload="metadata" src="public/${file}" aria-label="${alt}"></video>`
  } else {
    const tall = ['小程序','互动 H5','APP'].includes(activeProject().category)
    stage.innerHTML = `<button data-expand aria-label="放大查看${alt}" class="gallery ${tall ? 'phone' : ''}">
      <img alt="${alt}"><span class="magnify">${icon('expand')}</span></button>`
    const image = $('img',stage)
    image.onload = () => image.classList.toggle('long',!tall && image.naturalHeight > image.naturalWidth * 1.2)
    image.src = 'public/' + file
  }
  $('.media-bar').innerHTML = `<span class="media-caption" aria-live="polite">${alt}</span>
    ${list.length>1 ? `<span class="media-controls">${pager(-1,'上一张','slide')}${media+1} / ${list.length}${pager(1,'下一张','slide')}</span>` : ''}`
}
function changeSlide(step) {
  const list = assets(current().id)
  const media = (current().media + step + list.length) % list.length
  remember({media})
  drawMedia()
  $(`[data-slide="${step}"]`,panel)?.focus({preventScroll:true})
}
panel.addEventListener('click',event => {
  const btn = event.target.closest('button')
  if (!btn) return
  const d = btn.dataset
  if (d.folder != null) return enter('work',{category:categories[d.folder]})
  if (d.library) {
    const all = d.library === 'all'
    if (state.layers.at(-2)?.name === 'work' && !all) return back()
    remember({all,category:null,selected:null})
    drawWork(current())
    $(`[data-library="${d.library}"]`,panel).focus({preventScroll:true})
  }
  if (d.item) switchProject(Number(d.item))
  if (d.slide) changeSlide(Number(d.slide))
  if (d.expand != null) enter('viewer')
})

const lightbox = $('.lightbox')
const full = $('img',lightbox)
let zoom = 1
function zoomImage(level) {
  zoom = Math.min(6,Math.max(1,level))
  const w = lightbox.clientWidth, h = lightbox.clientHeight
  const ratio = full.naturalWidth / full.naturalHeight
  const before = (lightbox.scrollLeft + w/2) / lightbox.scrollWidth
  const y = lightbox.scrollTop / lightbox.scrollHeight
  full.style.width = Math.min(w,h*ratio) * zoom + 'px'
  lightbox.scrollLeft = before * lightbox.scrollWidth - w/2
  lightbox.scrollTop = y * lightbox.scrollHeight
  $('[data-zoom="-1"]').disabled = zoom <= 1
  $('[data-zoom="1"]').disabled = zoom >= 6
}
function openViewer() {
  const {file,alt} = assets(current().id)[current().media]
  if (!viewer.open) viewer.showModal()
  full.alt = alt
  $('.viewer-caption').textContent = alt
  full.onload = () => {
    lightbox.scrollTop = lightbox.scrollLeft = 0
    zoom = 1
    // Open long web captures at reading width. Fit and zoom remain available.
    const aspect = full.naturalWidth / full.naturalHeight
    zoomImage(aspect < .4 ? Math.min(6,lightbox.clientWidth / (lightbox.clientHeight*aspect)) : 1)
    lightbox.scrollTop = 0
  }
  full.src = 'public/' + file
}
$$('[data-zoom]').forEach(button => button.onclick = () => zoomImage(zoom * Math.pow(1.5, Number(button.dataset.zoom))))
$('[data-fit]').onclick = () => zoomImage(1)
full.onclick = () => zoomImage(zoom>1 ? 1 : 2)
window.addEventListener('resize', () => { if (viewer.open) zoomImage(zoom) })
document.addEventListener('keydown',event => {
  if (topLayer()?.name !== 'case' || event.target.matches('input,video') || event.altKey) return
  if (event.key === 'ArrowLeft') changeSlide(-1)
  if (event.key === 'ArrowRight') changeSlide(1)
})
