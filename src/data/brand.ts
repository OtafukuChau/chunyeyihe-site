export type RouteId =
  | "/"
  | "/ejiao-cake"
  | "/iron-gummy"
  | "/ritual"
  | "/gift"
  | "/transparency"
  | "/story";

export interface RouteMeta {
  id: RouteId;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
}

export const ROUTES: RouteMeta[] = [
  {
    id: "/",
    label: "首页",
    shortLabel: "首页",
    title: "春也颐和 TUNE SPRING · 新中式轻养生零食",
    description:
      "把中式食材做成随手可享的小食。春也颐和东阿阿胶糕与阿胶富铁软糖，年轻、简约、透明的日常轻养生体验。",
  },
  {
    id: "/ejiao-cake",
    label: "东阿阿胶糕",
    shortLabel: "阿胶糕",
    title: "东阿阿胶糕 · 5g×40 独立小袋 · 春也颐和",
    description:
      "阿胶添加量 ≥27%，0 蔗糖添加，5g×40 块独立密封分装。酒红长礼盒配米白腰封，茶桌日常与礼赠皆宜。",
  },
  {
    id: "/iron-gummy",
    label: "阿胶富铁软糖",
    shortLabel: "软糖",
    title: "阿胶富铁软糖 · 每粒含铁 3.6mg · 春也颐和",
    description:
      "180g 透明旋盖瓶装约 60 粒，每粒约 3g 标示含铁 3.6mg，酸甜咀嚼感，玄关与工位随手取用。",
  },
  {
    id: "/ritual",
    label: "早红晚黑",
    shortLabel: "节律",
    title: "早红晚黑 · 冬日轻养生节律与每日花费 · 春也颐和",
    description:
      "早两粒富铁软糖、晚一块东阿阿胶糕。自由定制每日食用节律，直观核算每日花费与月度盒数。",
  },
  {
    id: "/gift",
    label: "礼赠定制",
    shortLabel: "礼赠",
    title: "东方礼序 · 礼赠与企业定制 · 春也颐和",
    description:
      "低饱和酒红长礼盒与米白丝带礼袋，40 枚独立小袋全家好分。适合归家送长辈、伴手礼与企业节气定制。",
  },
  {
    id: "/transparency",
    label: "成分透明",
    shortLabel: "透明表",
    title: "成分与营养透明档案 · 春也颐和",
    description:
      "东阿阿胶糕与阿胶富铁软糖完整营养表对照（每100g 与单块/单粒换算）及普通食品合规说明。",
  },
  {
    id: "/story",
    label: "品牌介绍",
    shortLabel: "品牌",
    title: "品牌介绍 · 春也颐和 TUNE SPRING",
    description:
      "春也颐和 TUNE SPRING 品牌故事：把中式食材做成随手可享的小食，再忙也给自己留一点好好过日子的时间。",
  },
];

export const LINKS = {
  cakeDouyin:
    "https://haohuo.jinritemai.com/ecommerce/trade/detail/index.html?id=3847839229765877856",
  candyDouyin:
    "https://haohuo.jinritemai.com/ecommerce/trade/detail/index.html?id=3796778502620053892",
};

export const BRAND = {
  cn: "春也颐和",
  en: "TUNE SPRING",
  tagline1: "把中式食材做成随手可享的小食。",
  tagline2: "再忙，也给自己留一点好好过日子的时间。",
  company: "河南省春也颐和生物科技有限公司",
};

export const CAKE_GALLERY = [
  { src: "/media/cake-hero.webp", caption: "酒红长礼盒 · 40 袋与茶碟实拍" },
  { src: "/media/cake-40-open.webp", caption: "开盒实拍 · 5g × 40 枚独立密封小袋" },
  { src: "/media/cake-macro.webp", caption: "切面微距 · 黑芝麻、核桃仁、红枣与枸杞" },
  { src: "/media/cake-hand-light.webp", caption: "手拿透光切片 · 温润琥珀胶质" },
  { src: "/media/cake-flatlay.webp", caption: "宣纸平铺 · 5g 轻量标准切块" },
  { src: "/media/cake-sachet.webp", caption: "哑光红袋 · 放通勤包与工位不沾手" },
];

export const CAKE_INGREDIENTS = [
  {
    name: "阿胶",
    ratio: "添加量 ≥ 27%",
    role: "参与糕体凝聚与温润质感形成，实拍切片呈清透琥珀光泽。",
  },
  {
    name: "黑芝麻",
    ratio: "香气基底",
    role: "细密烘焙颗粒遍布切面，咀嚼时释放熟悉醇厚的东方谷物香。",
  },
  {
    name: "核桃仁",
    ratio: "可见大块",
    role: "饱满核桃瓣带来清脆层次，与柔韧胶体形成对比口感。",
  },
  {
    name: "红枣 & 枸杞",
    ratio: "风味点缀",
    role: "提供温和自然的果香与回甘，衬托茶席解馋体验。",
  },
  {
    name: "木糖醇",
    ratio: "0 蔗糖添加",
    role: "替代额外蔗糖提供克制甜度；营养表标示糖源自食材本身等。",
  },
  {
    name: "黄酒",
    ratio: "传统工艺",
    role: "经典中式辅料参与融合，衬出黑芝麻与坚果的温润香气。",
  },
];

export const CAKE_NUTRITION = [
  { item: "能量", per100: "1809 kJ", perUnit: "≈ 22 kcal (90 kJ)", nrv: "22%" },
  { item: "蛋白质", per100: "11.6 g", perUnit: "≈ 0.58 g", nrv: "19%" },
  { item: "脂肪", per100: "19.9 g", perUnit: "≈ 1.00 g", nrv: "33%" },
  { item: "饱和脂肪", per100: "1.5 g", perUnit: "≈ 0.08 g", nrv: "8%" },
  { item: "碳水化合物", per100: "51.5 g", perUnit: "≈ 2.58 g", nrv: "17%" },
  { item: "糖（食材等）", per100: "17.1 g", perUnit: "≈ 0.86 g", nrv: "—" },
  { item: "钠", per100: "40 mg", perUnit: "≈ 2 mg", nrv: "2%" },
];

export const CANDY_NUTRITION = [
  { item: "能量", per100: "1430 kJ", perUnit: "≈ 10 kcal (43 kJ)", nrv: "17%" },
  { item: "蛋白质", per100: "0 g", perUnit: "0 g", nrv: "0%" },
  { item: "脂肪", per100: "0 g", perUnit: "0 g", nrv: "0%" },
  { item: "碳水化合物", per100: "84.1 g", perUnit: "≈ 2.52 g", nrv: "28%" },
  { item: "钠", per100: "122 mg", perUnit: "≈ 3.7 mg", nrv: "6%" },
  { item: "铁", per100: "120 mg", perUnit: "3.6 mg / 粒", nrv: "24% / 粒" },
  { item: "维生素 C", per100: "200 mg", perUnit: "≈ 6.0 mg / 粒", nrv: "6% / 粒" },
];

export const RITUAL_MOMENTS = [
  {
    time: "AM 08:30",
    label: "早 · 红",
    place: "玄关 / 书桌",
    product: "阿胶富铁软糖",
    desc: "透明旋盖瓶放一眼可见处，出门前或打开电脑时顺手拧盖取 1–2 粒，酸甜果味轻松坚持。",
    img: "/media/scene-morning.webp",
  },
  {
    time: "PM 15:30",
    label: "午 · 歇",
    place: "工位 / 茶席",
    product: "东阿阿胶糕",
    desc: "下午微饿时拆开一袋 5g 独立小袋，不沾键盘不掉碎屑，配一杯热红茶或熟普。",
    img: "/media/scene-tea.webp",
  },
  {
    time: "PM 20:30",
    label: "晚 · 黑",
    place: "客厅 / 归家",
    product: "东阿阿胶糕",
    desc: "卸下一天忙碌，用一块核桃黑芝麻香给夜晚留几分钟安静的余地。",
    img: "/media/scene-winter.webp",
  },
];

export const GIFT_SCENES = [
  {
    title: "归家送长辈",
    tag: "体面且真会被吃完",
    desc: "告别堆在橱柜落灰的大罐保健品。酒红长礼盒配米白腰封，内含 40 袋独立分装，长辈泡茶随手拆一袋。",
    img: "/media/gift-bag-real.webp",
  },
  {
    title: "茶桌分食伴手礼",
    tag: "一人一袋干净利落",
    desc: "朋友聚会或拜访走亲，打开盒盖整整齐齐 40 枚红袋，按人数分取，既显心意又不给对方添负担。",
    img: "/media/cake-40-dish.webp",
  },
  {
    title: "企业节气与节日定制",
    tag: "冬至 · 春节 · 女神节 · 中秋",
    desc: "支持双品组合礼盒与腰封/贺卡定制，把实用、温和、有东方审美的中式轻小食送进员工与客户日常。",
    img: "/media/gift-set-study.webp",
  },
];
