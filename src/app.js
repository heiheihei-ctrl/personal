'use strict'

const $ = (selector, root = document) => root.querySelector(selector)
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)]
const icon = (name, cls = '') =>
  `<svg class="icon ${cls}" aria-hidden="true"><use href="#${name}"/></svg>`

const header = $('.site-header')
const menu = $('.menu-toggle')
const theme = $('.theme')
const surface = $('#surface')
const panel = $('#panel')
const sheet = $('.sheet')
const viewer = $('#viewer')
const brief = $('#brief')
const resumePath = 'public/yingyi-qian-resume.pdf'
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const whisper = $('#whisper')
let copyTimer

function setMenu(open) {
  header.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航')
  menu.innerHTML = icon(open ? 'close' : 'menu')
}
menu.onclick = event => {
  const open = !header.classList.contains('open')
  setMenu(open)
  if (open && event.detail === 0) $('#navigation a').focus()
}
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false)
})

function setTheme(night) {
  document.documentElement.dataset.theme = night ? 'night' : 'day'
  $('meta[name="theme-color"]').content = night ? '#021137' : '#e1f2ff'
  theme.title = night ? '切换到晴天' : '切换到星夜'
  theme.setAttribute('aria-label', theme.title)
  theme.innerHTML = icon(night ? 'sun' : 'moon')
}
setTheme(document.documentElement.dataset.theme === 'night')
theme.onclick = () => {
  setTheme(document.documentElement.dataset.theme !== 'night')
  try { localStorage.setItem('yingyi-theme', document.documentElement.dataset.theme) } catch {}
}


$('.lamp').onclick = () => theme.click()
$$('.work-count').forEach(el => el.textContent = projects.length)
$('#hints').onclick = event => {
  const off = $('.cabin').classList.toggle('no-labels')
  event.currentTarget.setAttribute('aria-pressed', String(!off))
  event.currentTarget.innerHTML = off ? icon('eye-off') + '显示标记' : icon('eye') + '隐藏标记'
}

// One scene and a stack of objects. Back always returns to the exact item that opened a layer.
const baseState = { scene:'island', layers:[] }
let state = history.state?.yingyi || baseState
const topLayer = () => state.layers.at(-1)
const current = () => state.layers.findLast(v => v.name !== 'viewer' && v.name !== 'brief')
function storeState(next, push = false) {
  state = next
  history[push ? 'pushState' : 'replaceState']({yingyi:state}, '')
}
function remember(values) {
  Object.assign(current(), values)
  storeState(state)
}
function enter(name, props = {}) {
  const wasOpen = surface.open
  storeState({...state, layers:[...state.layers, {name, tab:0, ...props}]}, true)
  render()
  if (!wasOpen && !reduced.matches) {
    const x = Number(sheet.dataset.x) - innerWidth/2
    const y = Number(sheet.dataset.y) - innerHeight/2
    if (Number.isFinite(x+y)) {
      sheet.animate([
        {transform:`translate(${x}px,${y}px) scale(.22) rotate(${x*.01}deg)`,opacity:0},
        {transform:'none',opacity:1}
      ],{duration:440,easing:'cubic-bezier(.18,.78,.23,1)'})
    }
  }
}
function enterScene(scene) {
  if (state.scene === scene) return
  if (scene === 'island') return history.back()
  storeState({scene,layers:[]}, true)
  render()
}
function back() {
  if (topLayer() || state.scene === 'desk') history.back()
}
function closeSurface() {
  if (state.layers.length) history.go(-state.layers.length)
}
function render() {
  whisper.hidden = true
  const desk = state.scene === 'desk'
  const changed = document.body.classList.contains('inside') !== desk
  document.body.classList.toggle('inside', desk)
  $('#home').inert = desk
  $('#desk').inert = !desk
  if (changed) {
    $('#location').textContent = desk ? '已进入工作室。选择桌面物件开始探索。' : '已回到小岛'
    $(desk ? '.monitor' : '.hero-actions .primary').focus({preventScroll:true})
  }
  const overlay = topLayer()?.name
  if (overlay === 'viewer' || overlay === 'brief') {
    if (!surface.open) drawPanel()
    return overlay === 'viewer' ? openViewer() : openBrief()
  }
  if (viewer.open || brief.open) {
    if (viewer.open) viewer.close()
    if (brief.open) brief.close()
    if (current()?.name === 'case') return
  }
  if (current()) drawPanel()
  else {
    surface.close()
    panel.replaceChildren()
  }
}
window.addEventListener('popstate', event => {
  const previous = current()
  state = event.state?.yingyi || baseState
  if (previous?.name === 'case' && current()?.name === 'work') {
    remember({selected:previous.id})
  }
  render()
})
function drawPanel() {
  const layer = current()
  surface.dataset.panel = layer.name
  $(`.prop[data-open="${layer.name}"]`)?.classList.add('visited')
  $('.route-back').hidden = state.layers.length < 2 || layer.name === 'case' || !!layer.category
  const renderer = {
    about:drawAbout, experience:drawExperience, award:drawAward, resume:drawResume,
    contact:drawContact, work:drawWork, case:drawCase
  }
  renderer[layer.name](layer)
  if (!surface.open) surface.showModal()
  else $('.close',surface).focus({preventScroll:true})
  if (layer.name === 'work' && layer.selected) {
    $(`[data-project="${layer.selected}"]`,panel)?.focus({preventScroll:true})
  }
}
function tabs(labels, selected) {
  return `<div class="tabs">${labels.map((name,i) =>
    `<button data-tab="${i}" aria-pressed="${i === selected}">${name}</button>`).join('')}</div>`
}
function tagLine(words) {
  return `<div class="tags">${words.map(name => `<span>${name}</span>`).join('')}</div>`
}
const projectLink = (id,label,chapter = 0) =>
  `<button class="link" data-project="${id}" data-chapter="${chapter}">${label} ${icon('arrow')}</button>`
const opener = (name,label) => `<button class="link" data-open="${name}">${label} ${icon('up-right')}</button>`
const specialties = [
  {
    name:'AI 应用', tools:['AI Agent','节点编排','无限画布'],
    detail:'参与 TAI 工作流编排功能的设计与开发。用户可在无限画布上连接节点，复用上一步的生成结果，沿不同分支继续创作。',
    examples:[['tai','TAI 工作流开发',1],['tai','赛事应用',2]]
  },
  {
    name:'前端交互', tools:['React','Vue 2/3','TypeScript','Canvas'],
    detail:'实现节点拖拽、连线、多选与快捷键操作。针对节点密集的画布优化渲染，让平移和缩放更流畅。',
    examples:[['tai','TAI 协作画布'],['gongcha','贡茶点单动效']]
  },
  {
    name:'后端服务', tools:['Node.js','NestJS','Spring Boot','Laravel'],
    detail:'用 Node.js 和 Express 搭建商城中间层，处理库存查询与订单创建。通过 JWT 和自定义注解在服务端校验资料访问权限。',
    examples:[['carve-site','Carve 商城中间层',1],['hx-deer','航小鹭权限校验',1]]
  },
  {
    name:'跨端开发', tools:['UniApp','Go','Vite','Tailwind CSS'],
    detail:'根据用户身份与资料级别展示预览和下载入口，支付成功后更新权限。用 Go 对接智能门锁，实现小程序滑动开仓。',
    examples:[['hx-deer','航小鹭权限管理'],['cjh','超级盒智能开仓']]
  },
  {
    name:'跨境电商', tools:['Shopify','GraphQL','Liquid','WordPress'],
    detail:'使用 Liquid 定制品牌店铺。通过 Node.js 和 Express 对接 Shopify API，串联商品展示、库存查询和订单创建。',
    examples:[['carve-site','Carve 独立站'],['posefootwear-site','POSE 主题定制']]
  },
  {
    name:'工程实践', tools:['Cursor','Codex','Git','日志监控'],
    detail:'用 Cursor 和 Codex 辅助编码、排查问题和重构，用 Git 管理版本。负责 TAI 的部署和日志监控，跟进线上故障。',
    examples:[['tai','TAI 平台'],['yxt','易学通独立交付',1]]
  }
]
function skillList(selected) {
  return `<div class="expertise">
    <h3>擅长复杂画布交互与全栈业务开发</h3>
    ${specialties.map(({name,tools,detail,examples},i) => `
      <section class="specialty">
        <button data-skill="${i}" aria-expanded="${i===selected}" aria-controls="skill-${i}">
          <strong>${name}</strong><span>${tools.join(' · ')}</span>${icon('arrow','down')}
        </button>
        <div id="skill-${i}" class="skill-body" ${i===selected?'':'hidden'}>
          <b>${tools.join(' · ')}</b>
          <p>${detail}</p>
          <div>${examples.map(([id,label,chapter])=>projectLink(id,label,chapter)).join('')}</div>
        </div>
      </section>`).join('')}
  </div>`
}
function drawAbout({tab, flipped, skill = 0}) {
  // A saved history entry may still point to the former third tab.
  tab = Math.min(tab, 1)
  const notes = [
    skillList(skill),
    `<h3>多模态工作流与检索增强生成</h3>
      <p>在已有 AI Agent 编排实践的基础上，进一步探索多模态输入、提示词优化与检索增强生成（RAG）。</p>
      <p>以建筑方案为例，先从手绘草图生成整体效果图，再沿不同的工作流分支细化入口与连廊，保留每一步的设计依据。</p>
      ${projectLink('tai','查看 TAI 在赛事中的应用',2)}`
  ]
  panel.innerHTML = `<div class="portrait-page">
    <button class="polaroid ${flipped?'flip':''}" data-flip aria-label="翻转照片" aria-pressed="${!!flipped}" title="翻转照片">
      <span class="photo">
        <span><img src="public/images/yingyi.webp" alt="钱盈熠的头像"><em>Yingyi Qian</em></span>
        <span><img src="public/images/avatar.jpg" alt="工作室里的白猫"><em>Meow !</em></span>
      </span>
    </button>
    <div class="portrait-note">
      <p class="eyebrow">About me</p><h2 id="panel-title">钱盈熠 <small>INFJ</small></h2>
      <p class="job">AI 全栈开发工程师<span>2023 年至今</span></p>
      ${tabs(['技术栈','最近在学'],tab)}<div class="note">${notes[tab]}</div>
    </div></div>`
}
function drawExperience({tab}) {
  const jobs = $$('article', $('#career').content)
  const years = ['2026','2025','2023','在校']
  const body = jobs[tab]?.innerHTML ||
    '<p class="period">2018 — 2023</p><h3>计算机网络技术</h3><p>2018–2023　郴州技师学院（预备技师班）</p><p>2021–2023　国家开放大学</p>'
  const related = [projectLink('tai','查看 TAI'),projectLink('carve-site','查看电商作品'),opener('work','浏览全部作品'),opener('award','荣誉与证书')]
  panel.innerHTML = `<div class="journal"><p class="eyebrow">Experience</p><h2 id="panel-title">成长经历</h2>
    ${tabs(years,tab)}<div class="entry">${body}<div class="related">${related[tab]}${tab === 3 ? '' : opener('award','荣誉与证书')}</div></div></div>`
}
function drawAward() {
  panel.innerHTML = `<div class="honors"><p class="eyebrow">Honors</p>
    <h2 id="panel-title">荣誉与证书</h2>${$('#awards').innerHTML}
    ${projectLink('xypt','看看传智杯参赛作品')}</div>`
}
function drawResume() {
  panel.innerHTML = `<div class="resume"><p class="eyebrow">Résumé</p><h2 id="panel-title">个人简历</h2>
    <div class="paper"><img src="public/images/yingyi.webp" alt="钱盈熠">
      <div><h3>钱盈熠</h3><p>AI 全栈开发工程师 · 三年经验</p><p>开发节点式 AI 工作流编辑器，也独立交付过知识付费与跨境商城。</p></div>
    </div>
    <div class="resume-work">
      ${projectLink('tai','TAI',1)}
      <p>基于 React 与 Canvas 实现节点拖拽、连线和多选，针对节点密集场景优化平移和缩放时的渲染。参与 Agent 工作流编排开发，支持下游节点复用前序生成结果。</p>
      ${projectLink('hx-deer','航小鹭',1)}
      <p>用 JWT 认证和自定义注解在服务端校验预览、下载权限。单次购买或开通 VIP 后更新权益，由同一套接口权限校验控制资料访问。</p>
      ${projectLink('carve-site','Carve',1)}
      <p>用 Node.js 与 Express 封装 Shopify Admin 和 Storefront API，通过 GraphQL 查询商品与库存。React 前端通过中间层管理购物车和创建订单，结账交由 Shopify Checkout。</p>
    </div>
    <div class="resume-skills"><div>前端 ${tagLine(['React','Canvas','TypeScript','UniApp'])}</div><div>服务端与接口 ${tagLine(['Node.js','Express','GraphQL','JWT','WebSocket'])}</div></div>
    <div class="related">${opener('experience','工作与学习')}${opener('award','荣誉与证书')}${opener('work','作品集')}</div>
    <a class="btn primary" href="${resumePath}" target="_blank" rel="noopener" ${location.protocol === 'file:' ? '' : 'download="钱盈熠-AI全栈开发工程师.pdf"'}>${location.protocol === 'file:' ? '查看原版 PDF '+icon('up-right') : '下载完整简历 '+icon('download')}</a></div>`
}
function drawContact() {
  panel.innerHTML = `<div class="postcard">
    <div><p class="eyebrow">For you</p><h2 id="panel-title">很高兴认识你。</h2>
    <p>如果你也在琢磨一个有趣的问题，<br>欢迎来聊聊。</p>
    <div class="email"><a href="mailto:19154916318@163.com">19154916318@163.com</a>
    <button class="circle" id="copy-mail" aria-label="复制邮箱" title="复制邮箱">${icon('copy')}</button><span role="status" id="copied"></span></div>
    <a class="btn primary" href="mailto:19154916318@163.com">${icon('mail')} 写邮件</a></div>
    <figure><img width="182" src="public/images/wechat-qr.png" alt="钱盈熠的微信二维码"><figcaption>扫码加微信</figcaption></figure>
  </div>`
  $('#copy-mail').onclick = copyMail
}
async function copyMail() {
  const address = $('.email a'), copyButton = $('#copy-mail'), message = $('#copied')
  clearTimeout(copyTimer)
  try {
    await navigator.clipboard.writeText(address.textContent)
    copyButton.innerHTML = icon('check')
    message.textContent = '邮箱已复制'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(address)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    message.textContent = '已选中邮箱，请手动复制'
  }
  copyTimer = setTimeout(() => {
    message.textContent = ''
    copyButton.innerHTML = icon('copy')
  }, 2400)
}
function speak(el, content) {
  whisper.hidden = false
  whisper.innerHTML = content
  const rect = el.getBoundingClientRect()
  whisper.style.top = Math.max(66, rect.top - whisper.offsetHeight - 10) + 'px'
  whisper.style.left = Math.max(10, Math.min(innerWidth - whisper.offsetWidth - 10,
    rect.left + rect.width/2 - whisper.offsetWidth/2)) + 'px'
}
function burst(button, heart) {
  if (reduced.matches) return
  const rect = button.getBoundingClientRect()
  for (let i=0; i<14; i++) {
    const dot = document.createElement('b')
    dot.textContent = heart ? '♥' : '✦'
    const x = rect.left + rect.width/2
    const y = rect.top + rect.height*.44
    dot.style.cssText = `left:${x}px;top:${y}px;color:${heart?'#ff7d86':'#fff7be'}`
    $('#motes').append(dot)
    dot.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,offset:.2},
      {opacity:0,transform:`translate(${140*Math.random()-70}px,${-45-100*Math.random()}px) scale(${Math.random()})`}],
      {duration:800+Math.random()*600,easing:'ease-out'}).onfinish = () => dot.remove()
  }
}
document.addEventListener('click', event => {
  const btn = event.target.closest('a,button')
  if (header.classList.contains('open') && !event.composedPath().includes(menu)) setMenu(false)
  if (!whisper.contains(event.target)) whisper.hidden = true
  if (!btn) return
  const d = btn.dataset
  if (d.scene || d.open) event.preventDefault()
  if (d.scene) return enterScene(d.scene)
  if (!surface.open && (d.open || d.project)) {
    const rect = btn.getBoundingClientRect()
    sheet.dataset.x = rect.left + rect.width/2
    sheet.dataset.y = rect.top + rect.height/2
  }
  if (d.open) return enter(d.open, d.all != null ? {all:true} : {})
  if (d.dismiss != null) return closeSurface()
  if (d.back != null) return back()
  if (d.project) return showProject(d.project, Number(d.chapter || 0))
  if (d.skill != null) {
    const skill = btn.getAttribute('aria-expanded') === 'true' ? -1 : Number(d.skill)
    remember({skill})
    $$('[data-skill]',panel).forEach((button,i) => {
      button.setAttribute('aria-expanded',String(i === skill))
      button.nextElementSibling.hidden = i !== skill
    })
    return
  }
  if (d.tab != null) {
    remember({tab:Number(d.tab)})
    if (current().name === 'case') return setChapter()
    drawPanel()
    $(`[data-tab="${d.tab}"]`,panel).focus({preventScroll:true})
  }
  if (d.flip != null) {
    const flipped = btn.classList.toggle('flip')
    btn.setAttribute('aria-pressed', String(flipped))
    remember({flipped})
  }
  if (d.cat != null) {
    burst(btn,true)
    speak(btn,'<img src="public/images/avatar.jpg" alt="">喵，今天吃什么？' + projectLink('hbzdcsm','让小猫帮你抽一道菜'))
  }
  if (btn.matches('.flowers')) {
    burst(btn,false)
    speak(btn,'送你一朵小雏菊，愿你今天也有好心情。')
  }
})
for (const el of [surface, viewer, brief]) {
  el.oncancel = event => { event.preventDefault(); back() }
  el.addEventListener('click',event => {
    if (event.target === el) back()
  })
}
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || surface.open || viewer.open) return
  if (header.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  } else if (!whisper.hidden) whisper.hidden = true
  else back()
})
window.addEventListener('resize', () => {
  whisper.hidden = true
  if (innerWidth > 820 && header.classList.contains('open')) setMenu(false)
})
window.addEventListener('DOMContentLoaded',render)
