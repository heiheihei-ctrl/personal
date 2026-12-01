
import { Project, ProjectCategory } from './types';
import { PROJECT_SUMMARIES } from './projectSummaries';
import armorLiteCardCover from './assets/project-covers/armor-lite.webp';
import blueboxJpSiteCardCover from './assets/project-covers/bluebox-jp-site.webp';
import carveSiteCardCover from './assets/project-covers/carve-site.webp';
import cjhCardCover from './assets/project-covers/cjh.webp';
import formadeSportsCardCover from './assets/project-covers/formade-sports.webp';
import gkzytCardCover from './assets/project-covers/gkzyt.webp';
import gongchaCardCover from './assets/project-covers/gongcha.webp';
import h5CampaignCardCover from './assets/project-covers/h5-campaign.webp';
import hbzdcsmCardCover from './assets/project-covers/hbzdcsm.webp';
import hxDeerCardCover from './assets/project-covers/hx-deer.webp';
import lxxdCardCover from './assets/project-covers/lxxd.webp';
import posefootwearSiteCardCover from './assets/project-covers/posefootwear-site.webp';
import xhAffairCardCover from './assets/project-covers/xh-affair.webp';
import yxtCardCover from './assets/project-covers/yxt.webp';
import zirasparkCsfqCardCover from './assets/project-covers/ziraspark-csfq.webp';
import packagingCover from './assets/vibe-coding/packaging.svg';

// 航小鹭小程序图片导入
import cjh1 from './assets/xcx/cjh/1.webp';
import cjh2 from './assets/xcx/cjh/2.webp';
import cjh3 from './assets/xcx/cjh/3.jpg';
import cjh4 from './assets/xcx/cjh/4.webp';
import cjh5 from './assets/xcx/cjh/5.png';
import cjh6 from './assets/xcx/cjh/6.jpg';

import hxl1 from './assets/xcx/hxl/微信图片_20251204150054_336_6.webp';
import hxl2 from './assets/xcx/hxl/微信图片_20251204150056_337_6.jpg';
import hxl3 from './assets/xcx/hxl/微信图片_20251204150058_338_6.jpg';
import hxl4 from './assets/xcx/hxl/微信图片_20251204150100_339_6.jpg';
import hxl5 from './assets/xcx/hxl/微信图片_20251204150101_340_6.jpg';
import hxl6 from './assets/xcx/hxl/微信图片_20251204150102_341_6.jpg';
import hxl7 from './assets/xcx/hxl/微信图片_20251204150133_342_6.webp';

// 香后事小程序图片导入
import xhs1 from './assets/xcx/xhs/微信图片_20250929000013_109_6.jpg';
import xhs2 from './assets/xcx/xhs/微信图片_20250929000014_110_6.jpg';
import xhs3 from './assets/xcx/xhs/微信图片_20250929000015_111_6.jpg';
import xhs4 from './assets/xcx/xhs/微信图片_20250929000016_112_6.jpg';
import xhs5 from './assets/xcx/xhs/微信图片_20250929000018_113_6.jpg';
import xhs6 from './assets/xcx/xhs/微信图片_20250929000019_114_6.jpg';
// 高考志愿通小程序图片导入
import gkzyt1 from './assets/xcx/gkzyt/1.png';
import gkzyt2 from './assets/xcx/gkzyt/2.png';
// 还不知道吃什么小程序图片导入
import hbzdcsm1 from './assets/xcx/hbzdcsm/微信图片_20251219094349_380_6.png';
import hbzdcsm2 from './assets/xcx/hbzdcsm/微信图片_20251219094349_381_6.png';
import hbzdcsm3 from './assets/xcx/hbzdcsm/微信图片_20251219094349_382_6.png';
// 联线心动小程序图片导入
import lxxd1 from './assets/xcx/lxxd/1.png';
import lxxd2 from './assets/xcx/lxxd/2.png';
import lxxd3 from './assets/xcx/lxxd/3.png';
import lxxd4 from './assets/xcx/lxxd/4.png';
import lxxd5 from './assets/xcx/lxxd/5.png';
import lxxd6 from './assets/xcx/lxxd/6.png';
import lxxd7 from './assets/xcx/lxxd/7.png';
import lxxd8 from './assets/xcx/lxxd/8.png';
import lxxd9 from './assets/xcx/lxxd/9.png';
import lxxd10 from './assets/xcx/lxxd/10.png';
import lxxd11 from './assets/xcx/lxxd/11.png';
import lxxd12 from './assets/xcx/lxxd/12.png';

// Shopify 图片导入
import formadeCover from './assets/shopify/formade/cover.webp';
import formadeProduct from './assets/shopify/formade/product-full.webp';
import formadeCollection from './assets/shopify/formade/basketball-full.webp';
import formadeHome from './assets/shopify/formade/home-full.webp';
import carve1 from './assets/shopify/carve/1.webp';
import carve2 from './assets/shopify/carve/2.webp';
import carve3 from './assets/shopify/carve/3.webp';
import posefootwear1 from './assets/shopify/posefootwear/1.webp';
import posefootwear2 from './assets/shopify/posefootwear/2.webp';
import posefootwear3 from './assets/shopify/posefootwear/3.webp';
import bluebox1 from './assets/shopify/bluebox/1.webp';
import bluebox2 from './assets/shopify/bluebox/2.webp';
import csfqFigma from './assets/shopify/csfq/cs-figma.png';
import csfq1 from './assets/shopify/csfq/cs-1.webp';
import csfq2 from './assets/shopify/csfq/cs-2.webp';
import csfq3 from './assets/shopify/csfq/cs-3.webp';
import csfq4 from './assets/shopify/csfq/cs-4.webp';
import csfq5 from './assets/shopify/csfq/cs-5.webp';
import armor1 from './assets/shopify/armorLite/1.webp';
import armor2 from './assets/shopify/armorLite/2.webp';
import armor3 from './assets/shopify/armorLite/3.webp';
import armor4 from './assets/shopify/armorLite/4.webp';
import armor5 from './assets/shopify/armorLite/5.webp';

// UI 设计图片导入
import xypt1 from './assets/ui/xypt/A3-客户端.webp';
import xypt2 from './assets/ui/xypt/2.png';

// Web 项目图片导入
import tai1 from './assets/web/tai/1.webp';
import tai2 from './assets/web/tai/2.webp';
import tai3 from './assets/web/tai/3.png';
import erp1 from './assets/web/erp/1.png';
import erp2 from './assets/web/erp/2.png';
import xmglxt1 from './assets/web/xmglxt/1.png';
import xmglxt2 from './assets/web/xmglxt/2.png';
import xmglxt3 from './assets/web/xmglxt/3.png';
import xmglxt4 from './assets/web/xmglxt/4.png';
import zxjkxt1 from './assets/web/zxjkxt/1.webp';
import hfcjcxt1 from './assets/web/hfcjcxt/1.webp';

// H5 图片导入
import ffl1 from './assets/h5/hdyx/ffl1.webp';
import ffl2 from './assets/h5/hdyx/ffl2.webp';
import migong1 from './assets/h5/hdyx/migong.webp';
import yxt1 from './assets/h5/yxt/微信图片_20250429225031_495_7.jpg';
import yxt2 from './assets/h5/yxt/微信图片_20250429225032_494_7.jpg';
import yxt3 from './assets/h5/yxt/微信图片_20250429225033_493_7.jpg';
import yxt4 from './assets/h5/yxt/微信图片_20250429225035_492_7.jpg';
import yxt5 from './assets/h5/yxt/微信图片_20250429225036_491_7.jpg';
import yxt6 from './assets/h5/yxt/微信图片_20250429225037_490_7.jpg';
import yxt7 from './assets/h5/yxt/微信图片_20250429225039_489_7.jpg';
import yxt8 from './assets/h5/yxt/微信图片_20250429225040_488_7.jpg';
import yxt9 from './assets/h5/yxt/微信图片_20250429225041_487_7.jpg';
import yxt10 from './assets/h5/yxt/微信图片_20250429225042_486_7.jpg';
import yxt11 from './assets/h5/yxt/微信图片_20250429225044_485_7.jpg';
import yxt12 from './assets/h5/yxt/微信图片_20250429225045_484_7.jpg';
import yxt13 from './assets/h5/yxt/微信图片_20250429225324_483_7.jpg';
import gongcha1 from './assets/h5/gongcha/1.png';
import gongcha2 from './assets/h5/gongcha/2.png';
import gongchaVideo1 from './assets/h5/gongcha/1696946262687.mp4';
import gongchaVideo2 from './assets/h5/gongcha/1696950113062.mp4';

const PROJECT_DATA: Omit<Project, 'summary' | 'implementation'>[] = [
  {
    id: 'formade-sports',
    title: 'Formade 运动装备品牌独立站',
    description: [
      '🏀 Formade 运动装备品牌的 Shopify 独立站，围绕篮球、足球、排球、美式橄榄球与匹克球等运动品类，串联品牌展示、分类选购与商品详情，呈现鲜明的竞技运动风格。',
      '🎨 视觉特色：\n• 以黑白为基础色，搭配金色公告栏、分类区块与品牌标识，建立统一的视觉层次\n• 大幅球场场景、运动影像与球体材质特写结合，突出运动氛围和产品质感\n• 使用醒目的窄体粗字标题、留白与整齐的商品网格，让品牌内容和选购信息清晰呈现',
      '🛍️ 页面与功能：\n• 首页整合运动主视觉、品牌介绍、热销分类切换、用户评价、品牌故事与资讯内容\n• 通过多运动分类入口组织产品，篮球专题进一步区分竞赛、比赛、训练与个性化定制系列\n• 提供按尺码选购入口，结合分组商品列表与横向浏览，帮助用户找到适合的装备\n• 商品详情采用缩略图图库与大图展示，集中呈现价格、尺码、数量、库存提示及加购和快捷支付入口\n• 通过材质卖点、场景图文、页内导航与关联商品推荐，衔接产品了解和后续选购\n• 配套定制装备、组合购买、邮件订阅与品牌内容入口，覆盖不同的浏览需求',
      '🎯 项目价值：\n将品牌运动形象与电商选购路径结合，让用户从运动场景进入具体品类，再通过商品细节、规格与推荐内容完成选购决策。'
    ].join('\n\n'),
    category: ProjectCategory.SHOPIFY,
    coverImage: formadeSportsCardCover,
    images: [formadeCover, formadeProduct, formadeCollection, formadeHome],
    link: 'https://formadesports.com/',
    tags: ['Shopify', '运动装备', '品牌视觉', '分类选购', '商品详情'],
    date: '2026-11-19'
  },
  {
    id: 'packaging-workshop',
    title: '刀版工坊 · 3D 包装盒预览',
    description: '把平面的包装设计，变成可以旋转查看的立体盒子。刀版工坊是一款在线包装盒预览工具，将 2D 刀版与 3D 成型效果放在同一界面，让结构、尺寸和贴图的调整更加直观。\n\n核心功能：\n• 2D / 3D 对照：一边查看展开刀版、裁切线与折线，一边观察包装盒的立体效果\n• 自定义尺寸：调整宽、高、深与插舌尺寸，也可使用预设盒型快速开始\n• 贴图替换：换上自己的包装图案，预览设计在盒体上的呈现效果\n• 折叠演示：通过折叠进度查看从展开平铺、盒身立起到封盖成形的变化\n• 自由查看：拖动旋转、滚轮缩放，双击复位视角，从不同角度检查设计\n• SVG 导出：将刀版图导出为矢量文件，便于后续设计调整\n\n适用场景：\n用于包装创意探索、贴图方案比较与结构演示，让设计师和品牌方在打样前更直观地沟通包装效果。',
    category: ProjectCategory.VIBE_CODING,
    images: [packagingCover],
    link: 'https://packaging-10mogskr01ms.maozi.io/',
    tags: ['Vibe Coding', '3D 预览', '包装设计', '贴图替换', 'SVG 导出'],
    date: '2026-11-05'
  },
  {
    id: 'carve-site',
    title: '"Carve" 跨境电商独立站',
    description: '🛍️ 基于 Shopify 深度定制的电商独立站，为跨境品牌提供专业级解决方案。\n\n✨ 技术亮点：\n• 使用 React 构建高性能前端界面，确保流畅的用户体验\n• Node.js 后端完美集成 Shopify API & GraphQL\n• 实现产品拉取、库存查询、订单创建等全流程自动化\n• 完美适配移动端，响应式设计保证各设备体验一致\n\n🎯 业务价值：为品牌商家提供从展示到交易的完整闭环，提升转化率与用户满意度。',
    category: ProjectCategory.SHOPIFY,
    coverImage: carveSiteCardCover,
    images: [carve1, carve2, carve3],
    link: 'http://47.254.67.102:9090/',
    tags: ['React', 'Node.js', 'Shopify API', 'GraphQL', 'TailwindCSS'],
    date: '2025-09-20'
  },
  {
    id: 'posefootwear-site',
    title: '"POSE footwear" 运动舒缓鞋履品牌官网',
    description: '👟 云端漫步科技旗下 POSE 运动舒缓拖凉鞋品牌的官方电商网站，面向全球消费者展示品牌理念与产品矩阵。\n\n🏢 品牌背景：\n• 云端漫步科技总部位于杭州，专注鞋履行业科技创新\n• POSE 品牌通过自研 Anti-stress 技术，结合人体工学设计与创新材料，为运动后恢复、长时间站立或行走人群提供卓越足部舒缓体验\n• 旗下另有 FIZO 个性化定制运动鞋品牌，以 3D 打印与环保材料实现可持续定制\n\n✨ 技术亮点：\n• 基于 Shopify CLI 进行主题本地开发与调试，高效迭代上线\n• 使用 TailwindCSS 构建响应式布局，完美适配 PC 端与移动端\n• 深度定制 Shopify 主题，实现新品展示、场景分类、活动专区等电商功能\n• 优化产品浏览与购物流程，提升品牌转化与用户购物体验\n\n🎯 业务价值：为 POSE 品牌打造专业的全球化电商门户，传递「用科技关爱人类的每一步，解锁自由之姿」的品牌理念，助力云端漫步科技引领鞋履行业变革。',
    category: ProjectCategory.SHOPIFY,
    coverImage: posefootwearSiteCardCover,
    images: [posefootwear1, posefootwear2, posefootwear3],
    link: 'https://posefootwear.com/',
    tags: ['Shopify CLI', 'TailwindCSS', '响应式设计', 'Liquid', '电商'],
    date: '2026-04-10'
  },
  {
    id: 'bluebox-jp-site',
    title: '"蓝盒子 Bluebox" 日本独立站',
    description: '🛏️ 万物安睡科技旗下知名睡眠品牌「蓝盒子（BLUEBOX）」的日本市场 Shopify 独立站，助力品牌拓展海外电商渠道。\n\n🏢 品牌背景：\n• 蓝盒子成立于 2019 年，是万物安睡（上海）科技有限公司旗下的睡眠品牌，主营床垫及家居睡眠产品\n• 核心产品 Z1 记忆棉弹簧床垫采用三段式聚点支撑设计，提供 100 天试睡与 25 年弹簧质保，曾获红点设计至尊奖、亚洲睡眠科技金奖等国际荣誉\n• 品牌从线上渠道起步，2023 年全平台销售额突破 8 亿元，全国布局超过 120 家睡眠体验店，在天猫、小红书等自媒体平台拥有广泛影响力\n• 品牌主张「让好睡眠成为习惯」，以简约、真诚、分享为价值观，持续深耕睡眠品类\n\n✨ 技术亮点：\n• 基于 Shopify CLI 进行主题本地开发与调试，高效迭代上线\n• 使用 TailwindCSS 构建响应式布局，完美适配 PC 端与移动端\n• 深度定制 Shopify 主题，适配日本市场产品展示与购物流程\n• 优化品牌视觉呈现与页面交互，提升海外用户购物体验\n\n🎯 业务价值：为蓝盒子品牌搭建日本市场专属电商门户，传递品牌睡眠理念，助力中国睡眠品牌出海拓展国际市场。',
    category: ProjectCategory.SHOPIFY,
    coverImage: blueboxJpSiteCardCover,
    images: [bluebox1, bluebox2],
    link: 'https://bluebox-jp.myshopify.com/pages/%E3%83%96%E3%83%A9%E3%83%B3%E3%83%89%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AA%E3%83%BC',
    tags: ['Shopify CLI', 'TailwindCSS', '响应式设计', 'Liquid', '电商'],
    date: '2026-05-23'
  },
  {
    id: 'ziraspark-csfq',
    title: '"酸醋发夹" Shopify 独立站',
    description: '🎀 醋酸发饰品牌「酸醋发夹」（ZiraSpark）的 Shopify 独立站，以 Quiet Luxury 美学打造高端发夹电商体验。\n\n🎨 品牌风格：\n• 整体视觉采用奶油色、米杏与深棕的暖色调，搭配衬线标题与大量留白，呈现精致而克制的精品电商气质\n• 产品摄影强调自然光感与材质细节，突出醋酸板材的色彩层次与光泽质感\n• 首页以「COLOR YOUR HAIR DAY」为主视觉，搭配分类入口、商品网格与品牌故事，形成完整的浏览闭环\n\n✨ 技术亮点：\n• 基于 Shopify CLI 进行主题本地开发、热更新与部署，高效还原 Figma 定制设计稿\n• 深度定制 Liquid 主题模板，覆盖首页、商品详情、FAQ、联系我们等核心页面\n• 实现色号/尺码变体选择、评价展示、FAQ 手风琴、关联推荐等交互模块\n• 响应式适配 PC 与移动端，保证各设备下的视觉一致性与购物流畅度\n\n🎯 业务价值：为醋酸发饰品牌搭建兼具设计感与转化力的独立站，传递「日常仪式感中的轻奢精选」品牌理念，助力新品系列推广与海外销售。',
    category: ProjectCategory.SHOPIFY,
    coverImage: zirasparkCsfqCardCover,
    images: [csfqFigma, csfq1, csfq2, csfq3, csfq4, csfq5],
    link: 'https://www.ziraspark.com/',
    tags: ['Shopify CLI', 'Liquid', 'Figma 还原', '响应式设计', '电商'],
    date: '2026-09-15'
  },
  {
    id: 'armor-lite',
    title: 'ArmorLite 防刺装备独立站',
    description: '🛡️ ArmorLite 防刺 / 防护装备品牌的英文 Shopify 独立站，把技术型产品讲清楚，同时保持战术风格并让下单路径足够简单。\n\n🎨 视觉方向：\n• 深海军蓝底色搭配电光蓝强调色，使用战术摄影与技术图解\n• 把产品教育放进页面：防护等级、纳米编织结构、FAQ\n• 每个商品都提供清晰的尺码、颜色与组合选择\n\n🛍️ 页面与功能：\n• 首页包含主视觉、防护等级说明、商品展示、技术区块与 FAQ\n• 分类页支持库存、价格与商品类型筛选\n• 商品卡展示颜色变体、价格、角标与加购入口\n• 礼品卡、运输保障与定制服务作为独立 SKU\n• 配置多币种与多语言店铺\n\n🎯 项目价值：让一个小众防护产品既能被看懂，也能被顺利买走。',
    category: ProjectCategory.SHOPIFY,
    coverImage: armorLiteCardCover,
    images: [armor1, armor2, armor3, armor4, armor5],
    link: 'https://armorlite.co/',
    tags: ['Shopify', 'Liquid', '产品教育', '分类筛选', '多币种'],
    date: '2026-07-08'
  },
  {
    id: 'tai',
    title: 'TAI 天宫·神匠 AI 创意与协同工作流平台',
    description: 'TAI 天宫·神匠是一款面向建筑设计、教育培训与创意设计场景的 AI 创意平台，以可视化节点画布连接文字提示、参考图片和 AI 生成模型，让用户在同一个工作流中组织素材、探索方案并持续细化创作成果。\n\n开发周期与个人职责：\n自 2026 年 6 月起由我独立负责整个项目的开发与迭代，持续推进核心创作功能和企业版协同能力，至今仍在持续开发中。\n\n核心功能：\n• 可视化工作流：通过节点与连线组合提示词、图片素材及生成任务，支持分支创作和生成结果的后续引用，形成连续的创作流程\n• 多模型图片生成：集成 Nano banana、Seedream 等模型，支持文生图、图生图，并可选择模型档位、画面比例与输出分辨率，在节点内直接预览生成结果\n• 建筑方案创作：结合手绘草图、用地红线和文字需求生成建筑效果图，进一步拓展鸟瞰总平面、入口人视角、连廊等场景，以及平面图、立面图和剖面图等方案表达\n• 画布操作与项目组织：提供项目切换与创建入口，配合画布缩放、缩略地图、文字、绘图和图层等工具，方便整理复杂工作流与设计素材\n• 平台服务入口：提供中英文切换、会员权益、积分展示、邀请码及企业版入口，满足个人创作与企业使用场景\n\n企业版多人协同：\n支持多名成员在同一个工作流画布中共同办公，通过成员头像与协作光标感知其他参与者的位置，围绕同一套素材、节点和生成结果协同开展创作与方案迭代。\n\n项目价值：\n将分散的 AI 图片生成操作组织为可视化、可衔接的工作流，帮助设计人员从创意输入推进到多视图方案表达，并通过企业版协同能力支持团队共同完成创作任务。',
    category: ProjectCategory.WEB,
    images: [tai1, tai2, tai3],
    link: 'https://tgtai.com/',
    tags: ['AI 图片生成', '可视化工作流', '建筑设计', '多人协同', '独立开发'],
    date: '2026-10-10'
  },
  {
    id: 'erp-system',
    title: 'ERP 企业管理系统',
    description: '🏢 企业级 ERP 管理系统，为企业提供全面的业务流程管理解决方案。\n\n✨ 技术亮点：\n• 集成积木报表技术，实现灵活的数据报表配置与展示\n• 支持多维度数据统计与分析，满足企业决策需求\n• 模块化架构设计，便于功能扩展与维护\n• 完善的权限管理体系，保障数据安全\n\n💻 技术实现：采用现代化的技术栈，结合积木报表实现强大的报表功能，为企业提供高效的管理工具。',
    category: ProjectCategory.WEB,
    images: [erp1, erp2],
    link: '#',
    tags: ['积木报表', '企业系统', '数据管理', '权限管理', '报表系统'],
    date: '2025-12-02'
  },
  {
    id: 'project-management',
    title: '项目管理系统',
    description: '📊 个人项目管理系统，用于管理个人项目相关的一套完整系统。\n\n✨ 核心功能：\n• 记事本功能，记录项目相关的重要信息和笔记\n• 项目数据统计，全面展示项目各项数据指标\n• 利润统计，清晰展示项目收益情况\n• 项目全生命周期管理，从创建到完成的全流程跟踪\n\n💻 技术实现：\n• 前端采用 Vue 框架，构建现代化的用户界面\n• 后端使用 Laravel 框架，提供稳定可靠的服务支持\n• 前后端分离架构，确保系统的高效运行和易于维护\n\n🎯 项目价值：为个人开发者提供专业的项目管理工具，帮助更好地组织和跟踪项目进展，提升工作效率。',
    category: ProjectCategory.WEB,
    images: [xmglxt1, xmglxt2, xmglxt3, xmglxt4],
    link: '#',
    tags: ['Vue', 'Laravel', '项目管理', '数据统计', '利润统计'],
    date: '2022-12-30'
  },
  {
    id: 'online-monitoring',
    title: '在线监控系统',
    description: '📹 基于 RTSP 流媒体的实时在线监控系统，通过内网摄像头实现 web 端实时视频监控。\n\n✨ 核心功能：\n• RTSP 流转换技术，将内网摄像头 RTSP 流转换为 web 端可播放的实时视频流\n• 实时视频监控，支持多路摄像头同时在线监控\n• 传感器数据展示，实时显示 pH 值、溶解氧等水质监测参数\n• 参数可视化，通过图表和仪表盘直观展示传感器数据变化趋势\n\n💻 技术实现：\n• 采用流媒体转换技术，实现 RTSP 到 Web 的实时转码\n• 前后端分离架构，确保视频流的稳定传输\n• 实时数据采集与展示，支持传感器数据的实时更新\n\n🎯 应用价值：为水质监测、环境监控等场景提供实时可视化的监控解决方案，提升监测效率与数据透明度。',
    category: ProjectCategory.WEB,
    images: [zxjkxt1],
    link: '#',
    tags: ['RTSP', '流媒体', '实时监控', '传感器数据', '数据可视化'],
    date: '2025-07-20'
  },
  {
    id: 'septic-tank-monitoring',
    title: '化粪池监测系统',
    description: '🗺️ 基于地图的化粪池监测管理系统，实现监测设备的可视化定位与状态管理。\n\n✨ 核心功能：\n• 地图标记定位，在地图上精确标记每个化粪池监测设备的地理位置\n• 设备状态监控，实时查看各监测设备的运行状态和监测数据\n• 多设备管理，支持批量查看和管理多个监测点的设备信息\n• 状态可视化，通过地图标记颜色和图标直观展示设备健康状态\n\n💻 技术实现：\n• 集成地图 API，实现设备位置的精准定位与展示\n• 实时数据接口，获取并展示各监测设备的实时状态\n• 响应式设计，支持 PC 端与移动端访问\n\n🎯 应用价值：为化粪池监测管理提供可视化的解决方案，帮助管理人员快速定位设备位置，及时掌握监测状态，提升管理效率。',
    category: ProjectCategory.WEB,
    images: [hfcjcxt1],
    link: '#',
    tags: ['地图定位', '设备监控', '实时状态', '数据可视化', 'GIS'],
    date: '2025-09-20'
  },
  {
    id: 'cjh',
    title: '“超级盒” 物联网自助仓储小程序',
    description: '超级盒（Bo⁺X）是一款连接线上租赁服务与线下智能仓储设备的微信小程序，面向行李寄存、家具存储及货物周转等场景，让客户自主选仓、下单并解锁使用，形成从线上预约到线下存取的完整自助服务流程。项目持续开发迭代，至今仍在更新。\n\n物联网对接与自助开仓：\n• 对接线下仓门智能锁及相关物联网设备，将小程序中的租赁订单与实际仓位关联，连接线上业务与线下设备使用\n• 提供滑动式“一键开仓”交互，客户可在订单页面自助触发解锁，减少现场人工协助\n• 提供开仓密码展示，配合线下设备完成密码输入与开仓操作，满足实际存取场景\n• 围绕租赁订单组织仓位使用与开仓入口，让客户从自助下单到到店存取均可通过小程序完成\n\n核心业务功能：\n• 多门店选仓：支持城市与区域筛选，展示门店距离、仓位编号、容积、尺寸及租赁价格，结合实拍图片和视频帮助客户选择合适空间\n• 自助租赁下单：支持周租、月租、启用日期和租赁期限选择，并记录客户获知渠道，满足不同寄存周期的需求\n• 订单与用仓管理：展示租赁起止时间、签约状态，提供退仓、换仓、授权他人使用，以及物品清单、订单详情和用户协议等入口\n• 到店路径指引：提供人行、车行指引，结合视频与图文说明帮助客户找到门店并完成自助存取\n• 配套服务：提供信息认证、发票申请、意见反馈、美团／点评核销记录及任务领代金券等入口\n\n项目亮点：\n将物联网设备控制融入实际租赁业务，把选仓、下单、订单管理与智能解锁串联为完整的客户自助流程，减少人工交接环节，为多门店迷你仓提供便捷的数字化服务。',
    category: ProjectCategory.MINI_PROGRAM,
    coverImage: cjhCardCover,
    images: [cjh1, cjh4, cjh3, cjh5, cjh2, cjh6],
    link: '#',
    tags: ['物联网对接', '智能门锁', '自助下单', '滑动解锁', '仓储租赁'],
    date: '2026-09-30'
  },
  {
    id: 'hx-deer',
    title: '"航小鹭" 知识付费小程序',
    description: '📚 一款精细化权限管理的知识付费小程序，为教育机构提供完整的数字化解决方案。\n\n🔐 核心功能：\n• 三级用户权限体系（普通/VIP/教师），实现精细化管理\n• 资料权限智能管控，保障内容价值\n• 在线充值支付系统，支持多种支付方式\n• 资料商城模块，打造知识生态闭环\n\n💻 技术架构：前端基于 UniApp + TailwindCSS 实现跨端适配；后端采用 JWT 认证与自定义注解拦截，确保安全性。',
    category: ProjectCategory.MINI_PROGRAM,
    coverImage: hxDeerCardCover,
    images: [hxl1, hxl2, hxl3, hxl4, hxl5, hxl6, hxl7],
    link: '#',
    tags: ['Vite', 'UniApp', 'TailwindCSS', '若依', '支付集成'],
    date: '2026-01-29'
  },
  {
    id: 'xh-affair',
    title: '"香后事" 殡葬预约小程序',
    description: '🏛️ 专业的公墓选址与预约 O2O 服务平台，为传统行业注入数字化活力。\n\n📍 核心能力：\n• 在线查看墓区位置，3D 可视化展示墓穴分布\n• 智能选穴预约系统，实时更新可用状态\n• 订单全生命周期管理，流程清晰透明\n• 攻克单穴/双穴复杂逻辑，实现精准状态同步\n\n⚡ 技术突破：解决了传统业务中复杂的墓穴类型判断与状态管理难题，大幅提升业务流程效率。',
    category: ProjectCategory.MINI_PROGRAM,
    coverImage: xhAffairCardCover,
    images: [xhs1, xhs2, xhs3, xhs4, xhs5, xhs6],
    link: '#',
    tags: ['Vite', 'UniApp', 'uView-Plus', '业务逻辑优化'],
    date: '2025-10-16'
  },
  {
    id: 'h5-campaign',
    title: '互动营销活动 H5',
    description: '🎪 高性能互动营销 H5 页面，打造极致的用户体验。\n\n🎬 技术亮点：\n• 图片懒加载与防抖节流优化，性能表现优异\n• 完美适配低端移动设备，保证流畅运行\n\n🎮 互动玩法：\n• "分分乐"：趣味互动游戏，提升用户参与度\n• "迷宫"：创意挑战模式，增强品牌记忆\n\n📈 营销价值：通过有趣的互动形式，显著提升用户转化率与品牌传播效果。',
    category: ProjectCategory.H5,
    coverImage: h5CampaignCardCover,
    images: [ffl1, ffl2, migong1],
    link: '#',
    tags: ['性能优化', 'GSAP'],
    date: '2025-12-05'
  },
  {
    id: 'yxt',
    title: '"易学通" 刷题考试系统 H5',
    description: '📖 一套完整的在线学习与考试系统 H5 应用，为教育机构提供智能化的刷题和考试解决方案。\n\n🎯 核心功能：\n• 海量题库管理系统，支持多种题型分类与标签\n• 智能刷题模式，自动记录错题与学习进度\n• 在线考试系统，支持计时、自动提交与成绩统计\n• 学习数据分析，可视化展示学习报告与知识薄弱点\n\n💻 技术实现：独立完成全栈开发，从前端界面到后端逻辑，从数据库设计到系统部署，全程把控项目质量。\n\n✨ 项目亮点：注重用户体验优化，确保在不同设备上流畅运行，为学员提供高效便捷的学习体验。',
    category: ProjectCategory.H5,
    coverImage: yxtCardCover,
    images: [yxt1, yxt2, yxt3, yxt4, yxt5, yxt6, yxt7, yxt8, yxt9, yxt10, yxt11, yxt12, yxt13],
    link: '#',
    tags: ['全栈开发', '题库系统', '在线考试', '数据可视化'],
    date: '2023-04-15'
  },
  {
    id: 'gongcha',
    title: '"贡茶" 在线点单网站',
    description: '🧋 贡茶奶茶店在线点单网站，为顾客提供便捷的在线下单服务。\n\n🛒 核心功能：\n• 精美的商品展示界面，清晰展示奶茶品类与价格\n• 购物车管理，支持商品添加、删除与数量修改\n• 订单提交系统，完整的下单流程体验\n• 响应式设计，完美适配 PC 端与移动端\n\n💻 技术实现：负责前端开发工作，使用现代化前端技术栈，打造流畅的用户交互体验。\n• 集成 Lottie 动画引擎，实现流畅丰富的动效，提升视觉体验\n\n🎨 设计亮点：注重界面美观性与易用性，让顾客轻松浏览商品并完成下单操作，提升品牌形象与用户体验。',
    category: ProjectCategory.H5,
    coverImage: gongchaCardCover,
    images: [gongcha1, gongcha2, gongchaVideo2, gongchaVideo1],
    link: '#',
    tags: ['前端开发', '购物车', '响应式设计', '用户体验', 'Lottie'],
    date: '2023-09-01'
  },
  {
    id: 'gkzyt',
    title: '"高考志愿通" 志愿填报小程序',
    description: '🎓 专为高考学子打造的志愿填报辅助小程序，帮助学生科学合理地选择心仪院校。\n\n📊 核心功能：\n• 院校信息查询，快速检索目标院校详情\n• 历年分数线查询，了解录取趋势与难度\n• 智能志愿推荐，基于分数与兴趣匹配适合院校\n• 志愿方案管理，支持多套方案对比与调整\n\n💻 技术实现：负责前端开发工作，使用 UniApp 框架实现跨端适配，确保在微信小程序中流畅运行。\n\n✨ 项目价值：为高考学子提供专业、便捷的志愿填报工具，帮助他们做出更明智的选择，助力实现大学梦想。',
    category: ProjectCategory.MINI_PROGRAM,
    coverImage: gkzytCardCover,
    images: [gkzyt1, gkzyt2],
    link: '#',
    tags: ['前端开发', 'UniApp', '数据展示', '用户体验'],
    date: '2024-11-09'
  },
  {
    id: 'hbzdcsm',
    title: '"还不知道吃什么" 生活助手小程序',
    description: '🍜 专为当代年轻人解决选择困难症和月光族问题而设计的生活助手小程序，提供有趣的决策工具和理财辅助功能。\n\n🎲 核心功能：\n• 3D小球趣味互动，通过有趣的互动效果随机抽取美食内容展示结果，帮助用户快速做出选择\n• 记账功能，记录日常收支，帮助用户管理财务，养成良好消费习惯\n• 卡路里计算功能，记录食物热量，辅助用户健康饮食管理\n• 智能决策系统，解决用户"今天吃什么"的纠结问题\n\n💡 项目价值：针对当代年轻人的纠结症和月光族问题提供综合解决方案，通过趣味化的互动形式和实用的功能工具，帮助用户做出更好的生活决策。\n\n✨ 设计亮点：3D小球互动效果增强用户体验趣味性，让决策过程变得轻松愉快。',
    category: ProjectCategory.MINI_PROGRAM,
    coverImage: hbzdcsmCardCover,
    images: [hbzdcsm3, hbzdcsm2, hbzdcsm1],
    link: 'https://www.bilibili.com/video/BV1SK411B7vk/?share_source=copy_web&vd_source=f832e9d34cb770f4397a430b5217ef6e',
    tags: ['UniApp', '3D互动', '记账系统', '卡路里计算', '用户体验'],
    date: '2022-11-16'
  },
  {
    id: 'xypt',
    title: '"懒人帮校园跑腿" 小程序',
    description: '🏃 校园生活服务小程序，为校园用户提供便捷的跑腿服务，解决校园内的配送需求。\n\n🎯 核心功能：\n• 跑腿订单发布与管理，支持多种服务类型\n• 配送员接单系统，实现订单快速匹配\n• 实时订单状态跟踪，保障服务透明度\n• 完善的评价体系，提升服务质量\n\n🏆 项目荣誉：第六届"传智杯"全国大学生IT技能大赛WEB前端微信小程序开发挑战赛参赛作品\n\n💻 技术实现：使用现代化前端技术栈，打造流畅的用户体验，为校园用户提供便捷的生活服务。',
    category: ProjectCategory.UI_DESIGN,
    images: [xypt1, xypt2],
    link: 'https://www.bilibili.com/video/BV1364y1p7dA/?share_source=copy_web&vd_source=f832e9d34cb770f4397a430b5217ef6e',
    tags: ['UI设计', '小程序', '校园服务', '传智杯'],
    date: '2023-12-15'
  },
  {
    id: 'lxxd',
    title: '"联线心动" 社交小程序',
    description: '💕 一款功能丰富的社交互动小程序，为用户提供多元化的社交体验与互动平台。\n\n🎯 核心功能：\n• 动态发布与管理，支持图文内容分享，打造个人社交空间\n• 点赞与评论系统，实现用户间的互动交流，增强社交粘性\n• 邀请功能，通过邀请好友扩大社交圈，提升平台活跃度\n• 订单管理，完善的订单系统支持各类社交服务交易\n• 提现功能，支持收益提现，为用户提供便捷的财务管理\n\n💻 技术实现：\n• 采用现代化小程序开发框架，确保流畅的用户体验\n• 完善的社交互动机制，支持实时消息推送与状态更新\n• 安全可靠的支付与提现系统，保障用户资金安全\n\n🎯 应用价值：为用户打造一个集社交、互动、交易于一体的综合性社交平台，通过丰富的功能提升用户参与度与平台活跃度。',
    category: ProjectCategory.MINI_PROGRAM,
    coverImage: lxxdCardCover,
    images: [lxxd1, lxxd2, lxxd3, lxxd4, lxxd5, lxxd6, lxxd7, lxxd8, lxxd9, lxxd10, lxxd11, lxxd12],
    link: '#',
    tags: ['社交', '动态发布', '互动', '订单管理', '提现系统'],
    date: '2024-04-20'
  }
];

export const PROJECTS: Project[] = PROJECT_DATA.map(project => {
  const details = PROJECT_SUMMARIES[project.id];
  if (!details) throw new Error(`Missing project summary: ${project.id}`);
  return { ...project, ...details };
});
