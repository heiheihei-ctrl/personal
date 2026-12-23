// 本地作品素材。每个项目首图用于预览，顺序与详情浏览一致。
const workMedia = {
  'formade-sports': [
    { file: 'work/formade-sports/1.webp', alt: 'Formade 篮球专题首页' },
    { file: 'work/formade-sports/2.webp', alt: '按训练用途与尺码浏览篮球系列' },
    { file: 'work/formade-sports/3.webp', alt: '篮球详情、规格与材质' },
    { file: 'work/formade-sports/4.webp', alt: 'Formade 运动装备品牌主页' },
  ],
  'packaging-workshop': [
    { file: 'work/packaging-workshop/packaging.svg', alt: '刀版工坊的刀版展开与折叠成型示意' },
  ],
  'carve-site': [
    { file: 'work/carve-site/1.webp', alt: 'Carve 家居商城首页' },
    { file: 'work/carve-site/2.webp', alt: '模块沙发商品详情与定制选项（测试商品）' },
    { file: 'work/carve-site/3.webp', alt: '商品列表与筛选条件' },
  ],
  'posefootwear-site': [
    { file: 'work/posefootwear-site/1.webp', alt: 'POSE 鞋履首页与运动场景分类' },
    { file: 'work/posefootwear-site/2.webp', alt: '鞋履详情、配色与尺码选择' },
    { file: 'work/posefootwear-site/3.webp', alt: '运动恢复与产品设计理念' },
  ],
  'bluebox-jp-site': [
    { file: 'work/bluebox-jp-site/1.webp', alt: '蓝盒子日本站产品故事' },
    { file: 'work/bluebox-jp-site/2.webp', alt: '品牌故事与睡眠研究专题' },
  ],
  'ziraspark-csfq': [
    { file: 'work/ziraspark-csfq/1.webp', alt: '发夹商城首页与色彩分类' },
    { file: 'work/ziraspark-csfq/2.webp', alt: '醋酸发夹详情与用户评价' },
    { file: 'work/ziraspark-csfq/3.webp', alt: '品牌故事与制造工艺' },
    { file: 'work/ziraspark-csfq/4.webp', alt: '发型灵感与文章入口' },
    { file: 'work/ziraspark-csfq/5.webp', alt: '联系表单与品牌地图' },
    { file: 'work/ziraspark-csfq/6.webp', alt: '商品详情与常见问题页面设计稿' },
  ],
  'armor-lite': [
    { file: 'work/armor-lite/1.webp', alt: 'ArmorLite 防护装备官网首页' },
    { file: 'work/armor-lite/2.webp', alt: '防护装备列表与库存筛选' },
    { file: 'work/armor-lite/3.webp', alt: '商品图片、尺码与加购' },
    { file: 'work/armor-lite/4.webp', alt: '防护面料结构与技术说明' },
    { file: 'work/armor-lite/5.webp', alt: '联系表单、地图与常见问题' },
  ],
  'tai': [
    { file: 'work/tai/1.webp', alt: '从建筑手稿生成效果图、平面图和立面图的节点画布' },
    { file: 'work/tai/2.webp', alt: '两名成员在同一画布协作生成小猫图片' },
    { file: 'work/tai/3.webp', alt: '天宫神匠官网与行业入口' },
  ],
  'erp-system': [
    { file: 'work/erp-system/1.webp', alt: 'ERP 进货订单与业务模块菜单' },
    { file: 'work/erp-system/2.webp', alt: '积木报表管理与新建报表入口' },
  ],
  'project-management': [
    { file: 'work/project-management/1.webp', alt: '项目管理系统的工作安排与日程记录' },
  ],
  'online-monitoring': [
    { file: 'work/online-monitoring/1.webp', alt: '水产养殖现场视频与水质趋势监测' },
  ],
  'septic-tank-monitoring': [
    { file: 'work/septic-tank-monitoring/1.webp', alt: '化粪池监测地图、设备状态与传感器图表' },
  ],
  'cjh': [
    { file: 'work/cjh/1.webp', alt: '超级盒首页的仓型推荐、区域筛选与门店列表' },
    { file: 'work/cjh/2.webp', alt: '福田上沙店门店详情、到店路线与仓位价格' },
    { file: 'work/cjh/3.webp', alt: 'A41 微型仓实拍、尺寸规格、租期与启用日期选择' },
    { file: 'work/cjh/4.webp', alt: '超级盒 AI 店长的选仓和找门店服务入口' },
    { file: 'work/cjh/5.webp', alt: '新客优惠券、会员权益与个人中心服务入口' },
  ],
  'hx-deer': [
    { file: 'work/hx-deer/1.webp', alt: '航小鹭教学资料首页（开发版）' },
    { file: 'work/hx-deer/2.webp', alt: '《雨巷》课件预览与下载入口（开发版）' },
    { file: 'work/hx-deer/3.webp', alt: '会员权益与开通选项（开发版）' },
    { file: 'work/hx-deer/4.webp', alt: '账户充值与支付方式（开发版）' },
    { file: 'work/hx-deer/5.webp', alt: '资料下载记录（开发版）' },
    { file: 'work/hx-deer/6.webp', alt: '平台通知和审核消息（开发版）' },
  ],
  'xh-affair': [
    { file: 'work/xh-affair/1.webp', alt: '香后事服务首页（开发版）' },
    { file: 'work/xh-affair/2.webp', alt: '园区介绍与分区选择（开发版）' },
    { file: 'work/xh-affair/3.webp', alt: '单双穴和可选位置示意图（开发版）' },
    { file: 'work/xh-affair/4.webp', alt: '预约提交表单（开发版）' },
    { file: 'work/xh-affair/5.webp', alt: '丧葬申报信息表单（开发版）' },
    { file: 'work/xh-affair/6.webp', alt: '预约与申报记录入口（开发版）' },
  ],
  'h5-campaign': [
    { file: 'work/h5-campaign/1.webp', alt: '迷宫活动的路径与方向按钮' },
    { file: 'work/h5-campaign/2.webp', alt: '翻翻乐活动的难度选择与游戏规则' },
  ],
  'yxt': [
    { file: 'work/yxt/1.webp', alt: '易学通学习进度与练习入口' },
    { file: 'work/yxt/2.webp', alt: '在线考试说明与开考入口' },
    { file: 'work/yxt/3.webp', alt: '模拟测试规则' },
    { file: 'work/yxt/4.webp', alt: '计时答题与上下题切换' },
    { file: 'work/yxt/5.webp', alt: '答题反馈与正确答案' },
    { file: 'work/yxt/6.webp', alt: '创建随机考试与设置考试时长' },
    { file: 'work/yxt/7.webp', alt: '选择题库、题量与分值' },
    { file: 'work/yxt/8.webp', alt: '考试计时与交卷' },
    { file: 'work/yxt/9.webp', alt: '易学通登录界面' },
  ],
  'gongcha': [
    { file: 'work/gongcha/1.webp', alt: '贡茶移动点单首页与购物车' },
    { file: 'work/gongcha/2.webp', alt: '结账页的订单列表与数量调整' },
    { file: 'work/gongcha/3.mp4', alt: '杯中茶饮加载动画与菜单入场' },
    { file: 'work/gongcha/4.mp4', alt: '取餐倒计时与订单状态切换' },
  ],
  'gkzyt': [
    { file: 'work/gkzyt/1.webp', alt: '高考志愿通院校筛选与历年分数线对比' },
  ],
  'hbzdcsm': [
    { file: 'work/hbzdcsm/1.webp', alt: '旋转菜名球与随机选餐入口' },
    { file: 'work/hbzdcsm/2.webp', alt: '卡路里日历与三餐记录' },
    { file: 'work/hbzdcsm/3.webp', alt: '日常收支与记账分类' },
  ],
  'xypt': [
    { file: 'work/xypt/1.webp', alt: '校园跑腿服务分类与下单须知' },
    { file: 'work/xypt/2.webp', alt: '校园跑腿客户端的下单与订单管理设计稿' },
  ],
  'lxxd': [
    { file: 'work/lxxd/1.webp', alt: '联线心动的邀请绑定入口' },
    { file: 'work/lxxd/2.webp', alt: '社交动态列表与发布入口' },
    { file: 'work/lxxd/3.webp', alt: '单条动态与评论互动' },
    { file: 'work/lxxd/4.webp', alt: '按年龄、地区与标签筛选' },
    { file: 'work/lxxd/5.webp', alt: '红娘招募活动与申请入口' },
    { file: 'work/lxxd/6.webp', alt: '申请提交与审核进度' },
    { file: 'work/lxxd/7.webp', alt: '自助服务选项与支付' },
    { file: 'work/lxxd/8.webp', alt: '好友邀请统计与记录' },
  ],
  'gamefi-pro': [
    { file: 'work/gamefi-pro/home.png', alt: '交易所首页：GFC/USDT 行情与钱包、购买和充值入口' },
    { file: 'work/gamefi-pro/game.png', alt: '游戏中心：GFC 钻石、碎钻余额与闪兑入口' },
    { file: 'work/gamefi-pro/nft-market.png', alt: 'C2C NFT 市场：买卖、订单发布与系列筛选' },
    { file: 'work/gamefi-pro/wallet.png', alt: '我的账户：USDT、GFC 余额与质押收益概览' },
  ],
  'goc-exchange': [
    { file: 'work/goc-exchange/asset-overview.png', alt: '资产总览：USDT/GOC 总资产、收益趋势与币种行情' },
    { file: 'work/goc-exchange/investment.png', alt: '质押投资：GOC 账户余额、投资计划与收益结算' },
    { file: 'work/goc-exchange/personal-center.png', alt: '个人中心：链上钱包地址、总资产与账户管理入口' },
    { file: 'work/goc-exchange/deposit-networks.png', alt: '充值页面：切换 Ethereum、TRON 与 BSC 网络并扫码充值' },
    { file: 'work/goc-exchange/security-onboarding.png', alt: '安全引导：账户安全与信息加密提示' },
  ],
}
