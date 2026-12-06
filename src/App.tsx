import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import {
  BRAND,
  CAKE_GALLERY,
  CAKE_INGREDIENTS,
  CAKE_NUTRITION,
  CANDY_NUTRITION,
  GIFT_SCENES,
  LINKS,
  RITUAL_MOMENTS,
  ROUTES,
  type RouteId,
} from "./data/brand";

function normalizePath(p: string): RouteId {
  const clean = p.replace(/\/+$/, "") || "/";
  const found = ROUTES.find((r) => r.id === clean);
  return found ? found.id : "/";
}

function runViewTransition(update: () => void) {
  if (
    typeof document !== "undefined" &&
    "startViewTransition" in document &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    (document as Document & { startViewTransition: (cb: () => void) => void }).startViewTransition(() => {
      flushSync(update);
    });
  } else {
    update();
  }
}

const HOME_SHOWCASE = [
  {
    id: "cake" as const,
    tab: "东阿阿胶糕",
    eyebrow: "5g × 40 块 · 独立密封小袋",
    title: "把传统东方茶点，做成每天随手拆的一小块",
    desc: "阿胶添加量 ≥27%，0 蔗糖添加。打开酒红长礼盒，是 40 枚整齐排好的哑光红袋；掰开切面，黑芝麻与核桃仁清清楚楚。",
    tags: ["阿胶 ≥27%", "0 蔗糖添加", "200g 礼盒装"],
    price: "¥69",
    unit: "约 ¥1.73 / 块",
    img: "/media/cake-hero.webp",
    alt: "春也颐和东阿阿胶糕礼盒与独立小袋实拍",
    route: "/ejiao-cake" as RouteId,
    buyUrl: LINKS.cakeDouyin,
  },
  {
    id: "candy" as const,
    tab: "阿胶富铁软糖",
    eyebrow: "180g 约 60 粒 · 透明旋盖瓶",
    title: "单粒含铁写清楚，酸甜轻嚼很好坚持",
    desc: "每粒约 3g 标示含铁 3.6mg，红葡萄与蔓越莓果味咀嚼感。白粉外盒内藏透明旋盖小瓶，放玄关或工位桌角一眼可见。",
    tags: ["3.6mg 铁 / 粒", "约 60 粒", "透明旋盖瓶"],
    price: "¥19.9",
    unit: "约 ¥0.33 / 粒",
    img: "/media/campaign-candy.webp",
    alt: "春也颐和阿胶富铁软糖静物展示",
    route: "/iron-gummy" as RouteId,
    buyUrl: LINKS.candyDouyin,
  },
  {
    id: "ritual" as const,
    tab: "早红晚黑组合",
    eyebrow: "早两粒 · 晚一块 · 每日约 ¥2.39",
    title: "早上拧盖取软糖，晚上泡茶拆阿胶糕",
    desc: "不必大张旗鼓的养生，把照顾自己拆成两个毫不费力的小动作。玄关与茶桌各留一处温柔余地。",
    tags: ["早 · 富铁软糖", "晚 · 东阿阿胶糕", "日均 ≈ ¥2.39"],
    price: "¥88.9",
    unit: "双品组合参考价",
    img: "/media/campaign-ritual.webp",
    alt: "早红晚黑双品日常轻养生俯拍",
    route: "/ritual" as RouteId,
    buyUrl: LINKS.cakeDouyin,
  },
];

const HOME_LOOKBOOK = [
  { title: "实拍 40 袋", sub: "拉开内盒整齐不散乱", img: "/media/cake-40-open.webp", to: "/ejiao-cake" as RouteId },
  { title: "切面微距", sub: "黑芝麻与核桃仁可见", img: "/media/cake-macro.webp", to: "/ejiao-cake" as RouteId },
  { title: "午后茶席", sub: "5g 轻份量配一杯热茶", img: "/media/scene-tea.webp", to: "/ritual" as RouteId },
  { title: "东方礼序", sub: "酒红礼袋拎得出门", img: "/media/gift-bag-real.webp", to: "/gift" as RouteId },
];

function HomePage({ navigate }: { navigate: (to: RouteId) => void }) {
  const [activeKey, setActiveKey] = useState<"cake" | "candy" | "ritual">("cake");
  const current = HOME_SHOWCASE.find((item) => item.id === activeKey) ?? HOME_SHOWCASE[0];

  const switchShowcase = (id: "cake" | "candy" | "ritual") => {
    if (id === activeKey) return;
    runViewTransition(() => setActiveKey(id));
  };

  return (
    <div className="wrap page-shell">
      <section className="hero-grid">
        <div>
          <span className="eyebrow-pill">TUNE SPRING · 新中式轻养生零食</span>
          <h1 className="h1-editorial">
            把中式食材
            <br />
            做成随手可享的小食
          </h1>
          <p className="lead">{BRAND.tagline2}</p>
          <div className="hero-actions">
            <a
              href="/ejiao-cake"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                navigate("/ejiao-cake");
              }}
            >
              探索东阿阿胶糕 <span className="arrow">→</span>
            </a>
            <a
              href="/ritual"
              className="btn btn-outline"
              onClick={(e) => {
                e.preventDefault();
                navigate("/ritual");
              }}
            >
              早红晚黑节律器
            </a>
          </div>
        </div>
        <div className="hero-media">
          <img
            src="/media/campaign-gift.webp"
            alt="春也颐和东阿阿胶糕与阿胶富铁软糖洞石静物"
            fetchPriority="high"
          />
          <div className="hero-float-badge">温润 · 有光 · 东阿阿胶糕 × 富铁软糖</div>
        </div>
      </section>

      <section className="section-gap reveal-on-scroll">
        <div className="stage-header">
          <div>
            <p className="kicker">SIGNATURE COLLECTION · 精选展台</p>
            <h2 className="h2-editorial" style={{ marginBottom: 0 }}>
              轻盈入日常，点按切换细看
            </h2>
          </div>
          <div className="segment-control" role="tablist" aria-label="切换主打商品">
            {HOME_SHOWCASE.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeKey === item.id}
                className={`segment-btn ${activeKey === item.id ? "is-active" : ""}`}
                onClick={() => switchShowcase(item.id)}
              >
                {item.tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flagship-stage">
          <div className="stage-grid soft-swap" key={current.id}>
            <div className="stage-visual">
              <img src={current.img} alt={current.alt} />
            </div>
            <div>
              <p className="kicker">{current.eyebrow}</p>
              <h3 className="serif" style={{ fontSize: "clamp(22px, 3.6vw, 30px)", lineHeight: 1.32, margin: "0 0 12px" }}>
                {current.title}
              </h3>
              <p className="lead" style={{ fontSize: 14.5 }}>{current.desc}</p>
              <div className="tag-pills">
                {current.tags.map((t) => (
                  <span key={t} className="soft-tag">{t}</span>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 20 }}>
                <span className="price-num">{current.price}</span>
                <span className="price-unit">{current.unit}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <a
                  href={current.route}
                  className="btn btn-primary btn-sm"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(current.route);
                  }}
                >
                  查看完整详情 <span className="arrow">→</span>
                </a>
                <a
                  href={current.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  去抖音官方店 ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-gap reveal-on-scroll">
        <p className="kicker">VISUAL JOURNAL · 实拍与生活切片</p>
        <h2 className="h2-editorial" style={{ marginBottom: 16 }}>
          左右轻滑，看真实质感
        </h2>
        <div className="lookbook-viewport">
          <div className="snap-scroller" role="region" aria-label="实拍与场景画廊">
            {HOME_LOOKBOOK.map((card) => (
              <a
                key={card.title}
                href={card.to}
                className="snap-card"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(card.to);
                }}
              >
                <div className="snap-card-img">
                  <img src={card.img} alt={card.title} loading="lazy" decoding="async" />
                </div>
                <div className="snap-card-body">
                  <div className="serif" style={{ fontSize: 17, fontWeight: 600 }}>{card.title}</div>
                  <div style={{ fontSize: 13, color: "var(--ink-muted)", marginTop: 2 }}>{card.sub}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section-gap reveal-on-scroll">
        <div className="info-panel" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 20 }}>
          <div style={{ maxWidth: 640 }}>
            <p className="kicker" style={{ marginBottom: 6 }}>ABOUT TUNE SPRING · 品牌介绍</p>
            <h2 className="serif" style={{ fontSize: "clamp(20px, 3.4vw, 26px)", margin: "0 0 8px", lineHeight: 1.35 }}>
              年轻人的新中式轻养生小食
            </h2>
            <p className="lead" style={{ fontSize: 14 }}>
              春也颐和相信，好的东方滋养不必停留在沉重的节日礼盒里。我们把熟悉的黑芝麻、核桃仁与阿胶放进 5g 独立小袋和透明旋盖小瓶，让日常照顾自己变得轻盈、透明、容易坚持。
            </p>
          </div>
          <a
            href="/story"
            className="btn btn-outline btn-sm"
            onClick={(e) => {
              e.preventDefault();
              navigate("/story");
            }}
          >
            阅读品牌介绍 <span className="arrow">→</span>
          </a>
        </div>
      </section>
    </div>
  );
}

function EjiaoCakePage({ navigate }: { navigate: (to: RouteId) => void }) {
  const [imgIdx, setImgIdx] = useState(0);
  const [ingIdx, setIngIdx] = useState(0);
  const currentImg = CAKE_GALLERY[imgIdx];
  const currentIng = CAKE_INGREDIENTS[ingIdx];

  return (
    <div className="wrap page-shell">
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div>
          <div className="gallery-main">
            <img key={currentImg.src} className="soft-swap" src={currentImg.src} alt={currentImg.caption} />
          </div>
          <div className="gallery-caption">{currentImg.caption}</div>
          <div className="thumb-row" role="tablist" aria-label="产品实拍切换">
            {CAKE_GALLERY.map((g, i) => (
              <button
                key={g.src}
                type="button"
                className={`thumb-btn ${i === imgIdx ? "is-active" : ""}`}
                onClick={() => setImgIdx(i)}
                aria-label={g.caption}
              >
                <img src={g.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="eyebrow-pill">EJIAO CAKE · 实拍档案</span>
          <h1 className="h1-editorial" style={{ fontSize: "clamp(28px,5vw,42px)" }}>
            东阿阿胶糕
          </h1>
          <p className="lead">
            把传统东方茶点放进 5g 独立密封小袋。酒红长礼盒配米白腰封，日常泡茶拆一块，回家送长辈也体面顺手。
          </p>

          <div className="spec-strip">
            <div className="spec-cell">
              <div className="spec-val">≥27%</div>
              <div className="spec-lbl">阿胶添加量</div>
            </div>
            <div className="spec-cell">
              <div className="spec-val">5g×40</div>
              <div className="spec-lbl">独立小袋 200g</div>
            </div>
            <div className="spec-cell">
              <div className="spec-val">¥69</div>
              <div className="spec-lbl">约 ¥1.73 / 块</div>
            </div>
          </div>

          <h2 className="serif" style={{ fontSize: 18, margin: "20px 0 8px" }}>
            点按查看核心配料
          </h2>
          <div className="chip-row">
            {CAKE_INGREDIENTS.map((ing, i) => (
              <button
                key={ing.name}
                type="button"
                className={`chip ${i === ingIdx ? "is-active" : ""}`}
                onClick={() => setIngIdx(i)}
              >
                {ing.name}
              </button>
            ))}
          </div>
          <div className="info-panel soft-swap" key={currentIng.name}>
            <div className="kicker" style={{ marginBottom: 4 }}>
              {currentIng.name} · {currentIng.ratio}
            </div>
            <p style={{ margin: 0, fontSize: 14 }}>{currentIng.role}</p>
          </div>

          <div className="hero-actions" style={{ marginTop: 22 }}>
            <a
              href={LINKS.cakeDouyin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              去抖音官方店购买 <span className="arrow">↗</span>
            </a>
            <a
              href="/transparency"
              className="btn btn-outline"
              onClick={(e) => {
                e.preventDefault();
                navigate("/transparency");
              }}
            >
              完整营养换算表
            </a>
          </div>

          <div className="compliance-note" style={{ marginTop: 18 }}>
            普通食品（其他食品·阿胶糕）。外盒标示「0 蔗糖添加」，食材本身含糖（营养表糖 17.1g/100g，单块 5g 约 0.86g、约 22 千卡）。含坚果与芝麻，过敏人群请留意包装配料表。
          </div>
        </div>
      </div>
    </div>
  );
}

function IronGummyPage({ navigate }: { navigate: (to: RouteId) => void }) {
  const [count, setCount] = useState(2);
  const [imgIdx, setImgIdx] = useState(0);
  const gallery = [
    { src: "/media/campaign-candy.webp", caption: "白粉纸盒与枣形深酒红软糖静物" },
    { src: "/media/scene-morning.webp", caption: "晨间书桌 · 透明磨砂旋盖瓶随手取用" },
    { src: "/media/campaign-ritual.webp", caption: "早红晚黑 · 双品日常轻养生搭配" },
  ];
  const mg = (count * 3.6).toFixed(1);
  const pct = Math.min(100, Math.round(((count * 3.6) / 15) * 100));
  const C = 2 * Math.PI * 38;
  const offset = C * (1 - pct / 100);

  return (
    <div className="wrap page-shell">
      <div className="product-detail-grid">
        <div className="product-gallery-col">
          <div className="gallery-main gallery-square">
            <img key={gallery[imgIdx].src} className="soft-swap" src={gallery[imgIdx].src} alt={gallery[imgIdx].caption} />
          </div>
          <div className="gallery-caption">{gallery[imgIdx].caption}</div>
          <div className="thumb-row">
            {gallery.map((g, i) => (
              <button
                key={g.src}
                type="button"
                className={`thumb-btn ${i === imgIdx ? "is-active" : ""}`}
                onClick={() => setImgIdx(i)}
                aria-label={g.caption}
              >
                <img src={g.src} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="eyebrow-pill">IRON-RICH GUMMY · 轻嚼小瓶</span>
          <h1 className="h1-editorial" style={{ fontSize: "clamp(28px,5vw,42px)" }}>
            阿胶富铁软糖
          </h1>
          <p className="lead">
            把单粒铁含量写明白的凝胶糖果。透明旋盖瓶摆在玄关或工位桌角，红葡萄与蔓越莓果味咀嚼感，日常轻松坚持。
          </p>

          <div className="spec-strip">
            <div className="spec-cell">
              <div className="spec-val">3.6mg</div>
              <div className="spec-lbl">每粒标示含铁</div>
            </div>
            <div className="spec-cell">
              <div className="spec-val">约 60 粒</div>
              <div className="spec-lbl">180g 透明旋盖瓶</div>
            </div>
            <div className="spec-cell">
              <div className="spec-val">¥19.9</div>
              <div className="spec-lbl">约 ¥0.33 / 粒</div>
            </div>
          </div>

          <div className="tag-pills">
            <span className="soft-tag">红葡萄 × 蔓越莓果味</span>
            <span className="soft-tag">单粒约 10 kcal</span>
            <span className="soft-tag">透明旋盖瓶易收纳</span>
          </div>

          <div className="ring-box">
            <svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true" style={{ flexShrink: 0 }}>
              <circle cx="46" cy="46" r="38" fill="none" stroke="var(--hairline)" strokeWidth="6" />
              <circle
                cx="46"
                cy="46"
                r="38"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="6"
                strokeDasharray={C}
                strokeDashoffset={offset}
                strokeLinecap="round"
                transform="rotate(-90 46 46)"
                style={{ transition: "stroke-dashoffset 0.45s cubic-bezier(0.22, 1, 0.36, 1)" }}
              />
              <text
                x="46"
                y="51"
                textAnchor="middle"
                fill="var(--ink)"
                fontSize="18"
                fontFamily="var(--font-serif)"
                fontWeight="700"
              >
                {pct}%
              </text>
            </svg>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                按成人每日标签铁参考值 15mg 换算
              </div>
              <div className="serif" style={{ fontSize: 22, fontWeight: 700, margin: "4px 0" }}>
                {count} 粒 · 含铁 {mg}mg
              </div>
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`chip ${count === n ? "is-active" : ""}`}
                    onClick={() => setCount(n)}
                  >
                    {n} 粒
                  </button>
                ))}
                <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                  ≈ ¥{(count * (19.9 / 60)).toFixed(2)}/天
                </span>
              </div>
            </div>
          </div>

          <div className="hero-actions">
            <a
              href={LINKS.candyDouyin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              去抖音官方店购买 <span className="arrow">↗</span>
            </a>
            <a
              href="/ritual"
              className="btn btn-outline"
              onClick={(e) => {
                e.preventDefault();
                navigate("/ritual");
              }}
            >
              搭配阿胶糕算花费
            </a>
          </div>

          <div className="compliance-note" style={{ marginTop: 18 }}>
            普通食品（凝胶糖果），非保健食品或药品。孕产妇、未成年人或有缺铁相关症状人群请遵循专业医生与营养师建议。
          </div>
        </div>
      </div>
    </div>
  );
}

function RitualPage() {
  const [candyPerDay, setCandyPerDay] = useState(2);
  const [cakePerDay, setCakePerDay] = useState(1);

  const dailyCost = candyPerDay * (19.9 / 60) + cakePerDay * (69 / 40);
  const monthlyCost = dailyCost * 30;
  const candyDays = candyPerDay > 0 ? Math.floor(60 / candyPerDay) : 0;
  const cakeDays = cakePerDay > 0 ? Math.floor(40 / cakePerDay) : 0;

  return (
    <div className="wrap page-shell">
      <span className="eyebrow-pill">DAILY RITUAL · 早红晚黑节律器</span>
      <h1 className="h1-editorial">给忙碌的日子，排一个轻节奏</h1>
      <p className="lead">
        早上玄关拧盖取软糖，晚上茶桌拆袋吃阿胶糕。自由调节每天份量，算清实际花费与一盒可享天数。
      </p>

      <div className="flagship-stage" style={{ marginTop: 24 }}>
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <div>
                <div className="serif" style={{ fontSize: 18, fontWeight: 600 }}>早 · 阿胶富铁软糖</div>
                <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                  约 ¥0.33/粒 · 含铁 {(candyPerDay * 3.6).toFixed(1)}mg
                </div>
              </div>
              <div className="stepper">
                <button type="button" onClick={() => setCandyPerDay((v) => Math.max(0, v - 1))} aria-label="减少软糖">−</button>
                <span>{candyPerDay} 粒</span>
                <button type="button" onClick={() => setCandyPerDay((v) => Math.min(4, v + 1))} aria-label="增加软糖">+</button>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <div>
                <div className="serif" style={{ fontSize: 18, fontWeight: 600 }}>晚 · 东阿阿胶糕</div>
                <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                  约 ¥1.73/块 · 热量约 {cakePerDay * 22} kcal
                </div>
              </div>
              <div className="stepper">
                <button type="button" onClick={() => setCakePerDay((v) => Math.max(0, v - 1))} aria-label="减少阿胶糕">−</button>
                <span>{cakePerDay} 块</span>
                <button type="button" onClick={() => setCakePerDay((v) => Math.min(3, v + 1))} aria-label="增加阿胶糕">+</button>
              </div>
            </div>
          </div>

          <div className="info-panel" style={{ background: "var(--bg-soft)", boxShadow: "none" }}>
            <div className="kicker" style={{ marginBottom: 4 }}>每日轻养生参考花费</div>
            <div className="serif" style={{ fontSize: 40, fontWeight: 700, color: "var(--accent)", lineHeight: 1.15 }}>
              ¥{dailyCost.toFixed(2)} <span style={{ fontSize: 15, fontWeight: 400, color: "var(--ink-muted)" }}>/ 天</span>
            </div>
            <div style={{ fontSize: 13.5, color: "var(--ink-muted)", marginTop: 10 }}>
              30 天参考花费约 <b>¥{monthlyCost.toFixed(0)}</b>
              {candyDays > 0 && <> · 一瓶软糖约吃 <b>{candyDays} 天</b></>}
              {cakeDays > 0 && <> · 一盒阿胶糕约吃 <b>{cakeDays} 天</b></>}
            </div>
          </div>
        </div>
      </div>

      <div className="grid-3 section-gap reveal-on-scroll">
        {RITUAL_MOMENTS.map((m) => (
          <article key={m.time} className="editorial-card">
            <div className="card-img card-img-tall" style={{ maxHeight: 360 }}>
              <img src={m.img} alt={`${m.label} ${m.product}`} loading="lazy" />
            </div>
            <div className="card-body">
              <div className="kicker" style={{ marginBottom: 0 }}>
                {m.time} · {m.place}
              </div>
              <h3 className="serif" style={{ fontSize: 20, margin: 0 }}>
                {m.label} · {m.product}
              </h3>
              <p className="lead" style={{ fontSize: 13.5 }}>{m.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function GiftPage() {
  return (
    <div className="wrap page-shell">
      <span className="eyebrow-pill">ORIENTAL GIFTING · 东方礼序</span>
      <h1 className="h1-editorial">礼盒负责体面，小袋负责被吃完</h1>
      <p className="lead">
        低饱和窑变酒红礼盒搭配素雅米白腰封与手提丝带，内置 40 枚独立密封小袋。送长辈不显沉重，待客分食干净利落。
      </p>

      <div className="grid-3" style={{ marginTop: 26 }}>
        {GIFT_SCENES.map((g) => (
          <article key={g.title} className="editorial-card reveal-on-scroll">
            <div className="card-img">
              <img src={g.img} alt={g.title} loading="lazy" />
            </div>
            <div className="card-body">
              <div className="kicker" style={{ marginBottom: 0 }}>{g.tag}</div>
              <h2 className="serif" style={{ fontSize: 20, margin: 0 }}>{g.title}</h2>
              <p className="lead" style={{ fontSize: 13.5 }}>{g.desc}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="info-panel section-gap" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <div>
          <div className="kicker" style={{ marginBottom: 4 }}>选购与团购咨询</div>
          <div className="serif" style={{ fontSize: 20, fontWeight: 600 }}>
            个人礼赠请直达抖音官方直营店 · 企业节气团购支持组合搭配
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a href={LINKS.cakeDouyin} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            阿胶糕礼盒 ¥69 <span className="arrow">↗</span>
          </a>
          <a href={LINKS.candyDouyin} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
            富铁软糖 ¥19.9 ↗
          </a>
        </div>
      </div>
    </div>
  );
}

function TransparencyPage() {
  const [tab, setTab] = useState<"cake" | "candy">("cake");
  const rows = tab === "cake" ? CAKE_NUTRITION : CANDY_NUTRITION;

  return (
    <div className="wrap page-shell">
      <span className="eyebrow-pill">ARCHIVE · 成分与营养透明档案</span>
      <h1 className="h1-editorial">先统一每百克，再换算手里这一份</h1>
      <p className="lead">
        把包装背面的数字摊开看清楚，方便同类横向比较，也能一眼知道手里这一块或一粒吃了多少。
      </p>

      <div className="segment-control" style={{ marginTop: 22 }}>
        <button
          type="button"
          className={`segment-btn ${tab === "cake" ? "is-active" : ""}`}
          onClick={() => runViewTransition(() => setTab("cake"))}
        >
          东阿阿胶糕 · 5g
        </button>
        <button
          type="button"
          className={`segment-btn ${tab === "candy" ? "is-active" : ""}`}
          onClick={() => runViewTransition(() => setTab("candy"))}
        >
          富铁软糖 · 3g
        </button>
      </div>

      <div className="grid-2 soft-swap" key={tab} style={{ marginTop: 20, alignItems: "start" }}>
        <div className="table-card">
          <table className="archival-table">
            <thead>
              <tr>
                <th>营养项目</th>
                <th className="num">每 100 克</th>
                <th className="num">{tab === "cake" ? "每 1 块 (5g)" : "每 1 粒 (3g)"}</th>
                <th className="num">NRV%</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.item}>
                  <td>{r.item}</td>
                  <td className="num">{r.per100}</td>
                  <td className="num accent-val">{r.perUnit}</td>
                  <td className="num">{r.nrv}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="editorial-card">
          <div className="card-img" style={{ aspectRatio: "4 / 3" }}>
            <img
              src={tab === "cake" ? "/media/scene-ingredients.webp" : "/media/campaign-candy.webp"}
              alt={tab === "cake" ? "东阿阿胶糕东方食材解构静物" : "阿胶富铁软糖品牌静物"}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="card-body">
            <div className="kicker" style={{ marginBottom: 0 }}>普通食品说明</div>
            <p className="lead" style={{ fontSize: 13.5 }}>
              {tab === "cake"
                ? "阿胶糕属于普通食品（其他食品），不具有疾病预防或治疗功能。外盒印有「0 蔗糖添加」，但原料自带糖分，故营养表标示糖 17.1g/100g（单块约 0.86g）。"
                : "阿胶富铁软糖属于普通食品（凝胶糖果），单粒标示含铁 3.6mg（占每日参考值约 24%）。如有持续疲劳或疑似缺铁情况，请及时就医检查。"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StoryPage({ navigate }: { navigate: (to: RouteId) => void }) {
  const pillars = [
    {
      num: "01",
      title: "熟悉好料，看得清切面",
      desc: "围绕黑芝麻、核桃仁、红枣、枸杞与阿胶等熟悉的中式食材打磨风味，把配料与单份换算坦诚写清楚，不靠玄乎概念。",
    },
    {
      num: "02",
      title: "轻盈形态，随手好坚持",
      desc: "5g 独立密封小袋与透明旋盖小瓶，放玄关、工位或茶桌边，不脏手、不散乱，把日常养护拆成顺手的小动作。",
    },
    {
      num: "03",
      title: "东方礼序，送人自用皆宜",
      desc: "低饱和酒红礼盒配素雅米白腰封，拎得出门、摆得上桌，更希望每一份礼物都能被收礼人真正拆开吃完。",
    },
  ];

  return (
    <div className="wrap page-shell">
      <section className="hero-grid">
        <div>
          <span className="eyebrow-pill">ABOUT US · 品牌介绍</span>
          <h1 className="h1-editorial">
            春也常新，
            <br />
            颐和入日常
          </h1>
          <p className="lead" style={{ marginBottom: 14 }}>
            {BRAND.tagline1}
            {BRAND.tagline2}
          </p>
          <p className="lead" style={{ fontSize: 14 }}>
            <strong>春也颐和（TUNE SPRING）</strong>隶属于{BRAND.company}，专注新中式轻养生零食。我们希望把传统东方食养食材从「只属于节日的沉重礼盒」中解放出来，以年轻、简约、有质感的方式，重新放回现代人的茶桌、书桌与通勤包里。
          </p>
          <div className="hero-actions">
            <a
              href="/ejiao-cake"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                navigate("/ejiao-cake");
              }}
            >
              浏览主打产品 <span className="arrow">→</span>
            </a>
            <a
              href="/transparency"
              className="btn btn-outline"
              onClick={(e) => {
                e.preventDefault();
                navigate("/transparency");
              }}
            >
              查看成分透明档案
            </a>
          </div>
        </div>

        <div className="hero-media">
          <img
            src="/media/scene-tea.webp"
            alt="春也颐和午后茶席与东阿阿胶糕"
            decoding="async"
          />
          <div className="hero-float-badge">春也颐和 · TUNE SPRING</div>
        </div>
      </section>

      <section className="section-gap reveal-on-scroll">
        <p className="kicker">OUR PHILOSOPHY · 三个坚持</p>
        <h2 className="h2-editorial" style={{ marginBottom: 20 }}>
          克制、透明、长久陪伴
        </h2>
        <div className="grid-3">
          {pillars.map((p) => (
            <div key={p.num} className="info-panel">
              <div className="kicker">{p.num}</div>
              <h3 className="serif" style={{ fontSize: 19, margin: "0 0 8px" }}>
                {p.title}
              </h3>
              <p className="lead" style={{ fontSize: 14 }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-gap reveal-on-scroll">
        <div className="flagship-stage">
          <div className="stage-grid">
            <div className="stage-visual">
              <img
                src="/media/gift-set-study.webp"
                alt="春也颐和酒红礼盒与手提礼袋套装"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <p className="kicker">BRAND PROFILE · 品牌档案</p>
              <h3 className="serif" style={{ fontSize: 24, margin: "0 0 12px" }}>
                春也颐和 TUNE SPRING
              </h3>
              <p className="lead" style={{ fontSize: 14, marginBottom: 16 }}>
                当前主力呈现「东阿阿胶糕（5g × 40 块）」与「阿胶富铁软糖（180g 约 60 粒）」两款日常轻小食，坚持普通食品透明口径，让每一次自用与礼赠都安心、体面。
              </p>
              <div className="tag-pills">
                <span className="soft-tag">{BRAND.company}</span>
                <span className="soft-tag">抖音品牌官方直营</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                <a
                  href={LINKS.cakeDouyin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  前往抖音官方店 <span className="arrow">↗</span>
                </a>
                <a
                  href="/gift"
                  className="btn btn-outline btn-sm"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/gift");
                  }}
                >
                  了解礼赠与定制
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function App({ initialPath }: { initialPath?: string }) {
  const [route, setRoute] = useState<RouteId>(() =>
    normalizePath(initialPath ?? (typeof window !== "undefined" ? window.location.pathname : "/"))
  );
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const onPop = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const meta = ROUTES.find((r) => r.id === route) ?? ROUTES[0];
    document.title = meta.title;
  }, [route]);

  const navigate = (to: RouteId) => {
    if (to !== route) {
      const fromIdx = ROUTES.findIndex((r) => r.id === route);
      const toIdx = ROUTES.findIndex((r) => r.id === to);
      document.documentElement.dataset.navDir = toIdx >= fromIdx ? "forward" : "backward";
      window.history.pushState({}, "", to);
      runViewTransition(() => setRoute(to));
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  };

  const navClick = (to: RouteId) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(to);
  };

  const mobileTabs: RouteId[] = ["/", "/ejiao-cake", "/iron-gummy", "/ritual", "/transparency"];

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a href="/" className="brand-link" onClick={navClick("/")} aria-label="春也颐和 TUNE SPRING 首页">
            <span className="brand-logo-mark" role="img" aria-label="春也颐和 TUNE SPRING" />
          </a>

          <nav className="desktop-nav" aria-label="主导航">
            {ROUTES.map((r) => (
              <a
                key={r.id}
                href={r.id}
                className={route === r.id ? "is-active" : ""}
                onClick={navClick(r.id)}
              >
                {route === r.id && <span className="nav-active-pill" aria-hidden="true" />}
                {r.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
              aria-label="切换纯白浅色与窑变夜色主题"
            >
              {theme === "light" ? "夜色" : "纯白"}
            </button>
            <a
              href={LINKS.cakeDouyin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              官方店 <span className="arrow">↗</span>
            </a>
          </div>
        </div>
      </header>

      <main className="page-main">
        <div key={route} className="soft-swap">
          {route === "/" && <HomePage navigate={navigate} />}
          {route === "/ejiao-cake" && <EjiaoCakePage navigate={navigate} />}
          {route === "/iron-gummy" && <IronGummyPage navigate={navigate} />}
          {route === "/ritual" && <RitualPage />}
          {route === "/gift" && <GiftPage />}
          {route === "/transparency" && <TransparencyPage />}
          {route === "/story" && <StoryPage navigate={navigate} />}
        </div>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div>
            <strong className="serif" style={{ letterSpacing: "0.18em", color: "var(--ink)" }}>
              {BRAND.cn} · {BRAND.en}
            </strong>
            <div style={{ marginTop: 4 }}>{BRAND.company}</div>
          </div>
          <div className="footer-links">
            <a href="/story" onClick={navClick("/story")}>品牌介绍</a>
            <a href="/gift" onClick={navClick("/gift")}>礼赠定制</a>
            <a href="/transparency" onClick={navClick("/transparency")}>成分透明</a>
            <a href={LINKS.cakeDouyin} target="_blank" rel="noopener noreferrer">东阿阿胶糕 ↗</a>
            <a href={LINKS.candyDouyin} target="_blank" rel="noopener noreferrer">阿胶富铁软糖 ↗</a>
          </div>
        </div>
      </footer>

      <nav className="mobile-tabbar" aria-label="移动端底部导航">
        {mobileTabs.map((id) => {
          const item = ROUTES.find((r) => r.id === id)!;
          return (
            <a
              key={id}
              href={id}
              className={route === id ? "is-active" : ""}
              onClick={navClick(id)}
            >
              {route === id && <span className="mobile-active-pill" aria-hidden="true" />}
              <svg className="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {id === "/" && <><path d="M3 10.5 12 3l9 7.5" /><path d="M5.5 9.5V20h13V9.5" /></>}
                {id === "/ejiao-cake" && <><rect x="3.5" y="7" width="17" height="12" rx="3" /><path d="M9.5 7v12M14.5 7v12" /></>}
                {id === "/iron-gummy" && <><rect x="7" y="6" width="10" height="14" rx="4" /><path d="M8.5 6V4.5a1.5 1.5 0 0 1 1.5-1.5h4a1.5 1.5 0 0 1 1.5 1.5V6" /></>}
                {id === "/ritual" && <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>}
                {id === "/transparency" && <><rect x="5" y="3.5" width="14" height="17" rx="2.5" /><path d="M8.5 8.5h7M8.5 12.5h7M8.5 16.5h4.5" /></>}
              </svg>
              <span>{item.shortLabel}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
