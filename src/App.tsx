import { useEffect, useState, type MouseEvent } from "react";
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

function HomePage({ navigate }: { navigate: (to: RouteId) => void }) {
  return (
    <div className="wrap page-shell">
      <section className="hero-grid">
        <div>
          <p className="kicker">TUNE SPRING · 新中式轻养生零食</p>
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
              看东阿阿胶糕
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
            src="/media/cake-hero.webp"
            alt="春也颐和东阿阿胶糕礼盒与独立小袋实拍"
            fetchPriority="high"
          />
          <span className="hero-seal">温润 · 有光</span>
        </div>
      </section>

      <hr className="divider" />

      <section>
        <p className="kicker">DUAL COLLECTION · 双品矩阵</p>
        <h2 className="h2-editorial">两款日常轻小食，各自顺手</h2>
        <div className="grid-2" style={{ marginTop: 20 }}>
          <article className="editorial-card">
            <a
              href="/ejiao-cake"
              className="card-img"
              onClick={(e) => {
                e.preventDefault();
                navigate("/ejiao-cake");
              }}
            >
              <img
                src="/media/cake-40-open.webp"
                alt="春也颐和东阿阿胶糕 5g×40 独立小袋"
                loading="lazy"
              />
            </a>
            <div className="card-body">
              <div className="kicker" style={{ marginBottom: 0 }}>
                阿胶添加量 ≥27% · 0 蔗糖添加
              </div>
              <h3 className="serif" style={{ fontSize: 22, margin: 0 }}>
                东阿阿胶糕
              </h3>
              <p className="lead" style={{ fontSize: 14 }}>
                5g × 40 块独立小袋，黑芝麻与核桃仁清晰可见。酒红长礼盒配米白腰封，茶桌自用与归家送礼皆体面。
              </p>
              <div className="price-row">
                <div>
                  <span className="price-num">¥69</span>{" "}
                  <span className="price-unit">200g · 约 ¥1.73/块</span>
                </div>
                <a
                  href="/ejiao-cake"
                  className="btn btn-outline btn-sm"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/ejiao-cake");
                  }}
                >
                  查看详情 →
                </a>
              </div>
            </div>
          </article>

          <article className="editorial-card">
            <a
              href="/iron-gummy"
              className="card-img"
              onClick={(e) => {
                e.preventDefault();
                navigate("/iron-gummy");
              }}
            >
              <img
                src="/media/campaign-candy.webp"
                alt="春也颐和阿胶富铁软糖透明旋盖瓶"
                loading="lazy"
              />
            </a>
            <div className="card-body">
              <div className="kicker" style={{ marginBottom: 0 }}>
                每粒含铁 3.6mg · 透明旋盖瓶
              </div>
              <h3 className="serif" style={{ fontSize: 22, margin: 0 }}>
                阿胶富铁软糖
              </h3>
              <p className="lead" style={{ fontSize: 14 }}>
                180g 约 60 粒，单粒约 3g。红葡萄与蔓越莓果味咀嚼感，放玄关或工位桌角，早上顺手拧盖取用。
              </p>
              <div className="price-row">
                <div>
                  <span className="price-num">¥19.9</span>{" "}
                  <span className="price-unit">约 60 粒 · 约 ¥0.33/粒</span>
                </div>
                <a
                  href="/iron-gummy"
                  className="btn btn-outline btn-sm"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/iron-gummy");
                  }}
                >
                  查看详情 →
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <hr className="divider" />

      <section className="grid-3">
        <div className="info-panel">
          <div className="kicker">01 · 实拍见料</div>
          <h3 className="serif" style={{ margin: "0 0 6px", fontSize: 18 }}>
            切面清晰，不藏糊
          </h3>
          <p className="lead" style={{ fontSize: 13.5 }}>
            整盒 40 袋独立分装与掰开切面均采用实物原拍，买前看清手里那一块的样子。
          </p>
        </div>
        <div className="info-panel">
          <div className="kicker">02 · 成分透明</div>
          <h3 className="serif" style={{ margin: "0 0 6px", fontSize: 18 }}>
            统一换算到单份
          </h3>
          <p className="lead" style={{ fontSize: 13.5 }}>
            不玩文字游戏，每 100g 标示与单块 5g / 单粒 3g 同步换算，严守普通食品边界。
          </p>
        </div>
        <div className="info-panel">
          <div className="kicker">03 · 东方礼序</div>
          <h3 className="serif" style={{ margin: "0 0 6px", fontSize: 18 }}>
            礼盒体面，拆开好分
          </h3>
          <p className="lead" style={{ fontSize: 13.5 }}>
            低饱和酒红礼盒与米白腰封，既能拎得出门，也能让收礼人每天顺手吃完。
          </p>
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
            <img src={currentImg.src} alt={currentImg.caption} />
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
          <p className="kicker">EJIAO CAKE · 实拍档案</p>
          <h1 className="h1-editorial" style={{ fontSize: "clamp(28px,5vw,40px)" }}>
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
          <div className="info-panel">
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
              去抖音官方店购买 ↗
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
            普通食品（其他食品·阿胶糕）。外盒标示「0 蔗糖添加」，食材本身含糖（营养表糖 17.1g/100g，单块 5g 约 0.86g、约 22 千卡）。含坚果与芝麻，过敏人群请以实物完整标签为准。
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
    { src: "/media/campaign-candy.webp", caption: "白粉纸盒与枣形深酒红软糖视觉" },
    { src: "/media/candy-real.webp", caption: "实物外盒正面 · 净含量 180g" },
    { src: "/media/candy-open.webp", caption: "开盒内含透明旋盖瓶 · 单手易取" },
  ];
  const mg = (count * 3.6).toFixed(1);
  const pct = Math.min(100, Math.round(((count * 3.6) / 15) * 100));
  const C = 2 * Math.PI * 38;
  const offset = C * (1 - pct / 100);

  return (
    <div className="wrap page-shell">
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div>
          <div className="gallery-main" style={{ aspectRatio: "3 / 4", maxHeight: 540 }}>
            <img src={gallery[imgIdx].src} alt={gallery[imgIdx].caption} />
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
                <img src={g.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="kicker">IRON-RICH GUMMY · 轻嚼小瓶</p>
          <h1 className="h1-editorial" style={{ fontSize: "clamp(28px,5vw,40px)" }}>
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
                style={{ transition: "stroke-dashoffset 0.35s ease" }}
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
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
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
              去抖音官方店购买 ↗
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
            普通食品（凝胶糖果），非保健食品或药品。孕产妇、未成年人或有缺铁相关症状人群请遵循专业医生与营养师建议。完整配料及食用量以现行实物标签为准。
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
      <p className="kicker">DAILY RITUAL · 早红晚黑节律器</p>
      <h1 className="h1-editorial">给忙碌的日子，排一个轻节奏</h1>
      <p className="lead">
        早上玄关拧盖取软糖，晚上茶桌拆袋吃阿胶糕。自由调节每天份量，算清实际花费与一盒可享天数。
      </p>

      <div className="editorial-card" style={{ marginTop: 24, padding: 22 }}>
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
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

          <div className="info-panel" style={{ margin: 0 }}>
            <div className="kicker" style={{ marginBottom: 4 }}>每日轻养生参考花费</div>
            <div className="serif" style={{ fontSize: 38, fontWeight: 700, color: "var(--accent)", lineHeight: 1.15 }}>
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

      <hr className="divider" />

      <div className="grid-3">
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
      <p className="kicker">ORIENTAL GIFTING · 东方礼序</p>
      <h1 className="h1-editorial">礼盒负责体面，小袋负责被吃完</h1>
      <p className="lead">
        低饱和窑变酒红礼盒搭配素雅米白腰封与手提丝带，内置 40 枚独立密封小袋。送长辈不显沉重，待客分食干净利落。
      </p>

      <div className="grid-3" style={{ marginTop: 26 }}>
        {GIFT_SCENES.map((g) => (
          <article key={g.title} className="editorial-card">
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

      <hr className="divider" />

      <div className="info-panel" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
        <div>
          <div className="kicker" style={{ marginBottom: 4 }}>选购与团购咨询</div>
          <div className="serif" style={{ fontSize: 20, fontWeight: 600 }}>
            个人礼赠请直达抖音官方直营店 · 企业节气团购支持组合搭配
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a href={LINKS.cakeDouyin} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            阿胶糕礼盒 ¥69 ↗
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
      <p className="kicker">ARCHIVE · 成分与营养透明档案</p>
      <h1 className="h1-editorial">先统一每百克，再换算手里这一份</h1>
      <p className="lead">
        把包装背面的数字摊开看清楚。以下数值依据现有品牌包装转录整理，最终请以收到的现行批次实物完整标签为准。
      </p>

      <div className="chip-row" style={{ marginTop: 22 }}>
        <button
          type="button"
          className={`chip ${tab === "cake" ? "is-active" : ""}`}
          onClick={() => setTab("cake")}
        >
          东阿阿胶糕（单块 5g）
        </button>
        <button
          type="button"
          className={`chip ${tab === "candy" ? "is-active" : ""}`}
          onClick={() => setTab("candy")}
        >
          阿胶富铁软糖（单粒约 3g）
        </button>
      </div>

      <div className="grid-2" style={{ marginTop: 18, alignItems: "start" }}>
        <div>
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
              src={tab === "cake" ? "/media/cake-label.webp" : "/media/candy-real.webp"}
              alt={tab === "cake" ? "阿胶糕实物背标局部" : "阿胶富铁软糖包装正面"}
              loading="lazy"
            />
          </div>
          <div className="card-body">
            <div className="kicker" style={{ marginBottom: 0 }}>普通食品合规声明</div>
            <p className="lead" style={{ fontSize: 13.5 }}>
              {tab === "cake"
                ? "阿胶糕属于普通食品（其他食品），不具有疾病预防或治疗功能。外盒印有「0 蔗糖添加」，但原料自带糖分，故营养表标示糖 17.1g/100g（单块约 0.86g）。"
                : "阿胶富铁软糖属于普通食品（凝胶糖果），单粒标示含铁 3.6mg（占每日参考值约 24%）。如有持续疲劳或疑似缺铁情况，请及时就医检查，不可用零食替代医疗干预。"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function App({ initialPath }: { initialPath?: string }) {
  const [route, setRoute] = useState<RouteId>(() =>
    normalizePath(initialPath ?? (typeof window !== "undefined" ? window.location.pathname : "/"))
  );
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onPop = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const meta = ROUTES.find((r) => r.id === route) ?? ROUTES[0];
    document.title = meta.title;
  }, [route]);

  const navigate = (to: RouteId) => {
    if (to !== route) {
      window.history.pushState({}, "", to);
      setRoute(to);
      window.scrollTo({ top: 0, behavior: "smooth" });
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
          <a href="/" className="brand-link" onClick={navClick("/")}>
            <span className="brand-cn">{BRAND.cn}</span>
            <span className="brand-en">{BRAND.en}</span>
          </a>

          <nav className="desktop-nav" aria-label="主导航">
            {ROUTES.map((r) => (
              <a
                key={r.id}
                href={r.id}
                className={route === r.id ? "is-active" : ""}
                onClick={navClick(r.id)}
              >
                {r.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setDark((d) => !d)}
              aria-label="切换宣纸浅色与窑变暗夜主题"
            >
              {dark ? "宣纸" : "夜色"}
            </button>
            <a
              href={LINKS.cakeDouyin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              官方店 ↗
            </a>
          </div>
        </div>
      </header>

      <main>
        {route === "/" && <HomePage navigate={navigate} />}
        {route === "/ejiao-cake" && <EjiaoCakePage navigate={navigate} />}
        {route === "/iron-gummy" && <IronGummyPage navigate={navigate} />}
        {route === "/ritual" && <RitualPage />}
        {route === "/gift" && <GiftPage />}
        {route === "/transparency" && <TransparencyPage />}
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div>
            <strong className="serif" style={{ letterSpacing: "0.18em", color: "var(--ink)" }}>
              {BRAND.cn} · {BRAND.en}
            </strong>
            <div style={{ marginTop: 4 }}>
              {BRAND.company} · 部分生活氛围图为艺术示意，配料与营养以实物标签为准。
            </div>
          </div>
          <div className="footer-links">
            <a href="/gift" onClick={navClick("/gift")}>礼赠定制</a>
            <a href="/transparency" onClick={navClick("/transparency")}>成分透明</a>
            <a href={LINKS.cakeDouyin} target="_blank" rel="noopener noreferrer">阿胶糕 ↗</a>
            <a href={LINKS.candyDouyin} target="_blank" rel="noopener noreferrer">富铁软糖 ↗</a>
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
              <span className="tab-dot">{item.shortLabel.slice(0, 1)}</span>
              <span>{item.shortLabel}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
