"use client";

import { useState } from "react";
import { ContactFooter, GlobalNav, ImageModuleGlow, MediaPlaceholder, ProjectDirectionNav } from "../../ui";

const projects = [
  ["多杀我几次我就无敌了", "玄幻 / 动作", "美术定调 · 重点集数 · 打斗特效", "/cg-project-01.webp", "center"],
  ["开局自带四个绝美兽夫", "东方玄幻/女频", "角色与场景体系 · 美术定调 · 重点集数", "/cg-project-02.webp", "center"],
  ["让S级诡异996，我在末世横行霸道", "末世 / 诡异", "角色与场景体系 · 氛围定调", "/cg-project-03.webp", "center"],
  ["头号玩家：我有神级赛车系统", "赛博朋克 / 赛车", "角色与场景体系 · 美术定调 · 载具视觉", "/cg-project-04.webp", "center"],
  ["史上最强师父", "玄幻 / 动作", "重点集数原画 · 海报 · 质量交付", "/cg-project-05.webp", "center"],
  ["吞噬星空（番外）", "商业剧 / 科幻", "角色 · 场景 · 概念资产提案", "/cg-project-06.webp", "center"],
];

const storyboardProjects = [
  { title: "多杀我几次，我就无敌了", imageSrc: "/cg-storyboard-01.webp" },
  { title: "开局自带四个绝美兽夫", imageSrc: "/cg-storyboard-02.webp" },
  { title: "世界末日？749局被曝光", imageSrc: "/cg-storyboard-03.webp" },
  { title: "史上最强师父", imageSrc: "/cg-storyboard-04.webp" },
] as const;

const posterItems = [
  { imageSrc: "/cg-poster-01.webp", imagePosition: "center", imageFit: "cover" as const },
  { imageSrc: "/cg-poster-02.webp", imagePosition: "center", imageFit: "cover" as const },
  { imageSrc: "/cg-poster-03.webp", imagePosition: "center", imageFit: "cover" as const },
  { imageSrc: "/cg-poster-04.webp", imagePosition: "center", imageFit: "cover" as const },
] as const;
const narrativeSceneViews = [
  { id: "main-day", label: "主视角（白天）", image: "/cg-scene-main-day.webp" },
  { id: "main-night", label: "黑夜版", image: "/cg-scene-main-night.webp" },
  { id: "reverse-day", label: "反打视角（白天）", image: "/cg-scene-reverse-day.webp" },
  { id: "reverse-night", label: "反打视角（黑夜）", image: "/cg-scene-reverse-night.webp" },
  { id: "stairs-day", label: "展台右边楼梯局部特写（白天）", image: "/cg-scene-stairs-day.webp" },
  { id: "stairs-night", label: "展台右边楼梯局部特写（黑夜）", image: "/cg-scene-stairs-night.webp" },
  { id: "top-day", label: "顶视图（白天）", image: "/cg-scene-top-day.webp" },
  { id: "top-night", label: "顶视图（黑夜）", image: "/cg-scene-top-night.webp" },
  { id: "room", label: "楼阁房间内的局部视图", image: "/cg-scene-room.webp" },
] as const;

type NarrativeSceneViewId = (typeof narrativeSceneViews)[number]["id"];

const narrativeHotspots: Array<{ id: string; target: NarrativeSceneViewId; label: string; x: string; y: string }> = [
  { id: "ceiling", target: "top-day", label: "进入顶视图（白天）", x: "46%", y: "15.2%" },
  { id: "reverse", target: "reverse-day", label: "进入反打视角（白天）", x: "46.2%", y: "42%" },
  { id: "pavilion", target: "room", label: "进入楼阁房间内的局部视图", x: "74.6%", y: "29.5%" },
  { id: "stairs", target: "stairs-day", label: "进入展台右边楼梯局部特写（白天）", x: "67%", y: "80.4%" },
];

function NarrativeSceneExplorer() {
  const [activeId, setActiveId] = useState<NarrativeSceneViewId>("main-day");
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);
  const [previewPage, setPreviewPage] = useState(0);
  const activeView = narrativeSceneViews.find((view) => view.id === activeId) ?? narrativeSceneViews[0];
  const previewViews = narrativeSceneViews.slice(1);
  const visiblePreviews = previewViews.slice(previewPage * 4, previewPage * 4 + 4);
  const selectView = (id: NarrativeSceneViewId) => setActiveId(id);

  return (
    <article className="scene-explorer" aria-label="《原来，她们才是主角》藏宝阁场景交互浏览">
      <img key={activeView.id} className="scene-explorer-bg" src={activeView.image} alt={activeView.label} decoding="async" /><ImageModuleGlow/>
      <header className="scene-explorer-topbar"><span aria-hidden="true">◇</span><strong>《原来，她们才是主角》东方玄幻 · 藏宝阁场景案例</strong></header>

      {activeId === "main-day" && (
        <div className="scene-hotspot-layer" aria-label="场景热点">
          {narrativeHotspots.map((hotspot) => (
            <button
              key={hotspot.id}
              type="button"
              className="scene-hotspot"
              style={{ left: hotspot.x, top: hotspot.y }}
              aria-label={hotspot.label}
              onMouseEnter={() => setHoveredHotspot(hotspot.id)}
              onMouseLeave={() => setHoveredHotspot(null)}
              onFocus={() => setHoveredHotspot(hotspot.id)}
              onBlur={() => setHoveredHotspot(null)}
              onClick={() => selectView(hotspot.target)}
            >
              <img src={hoveredHotspot === hotspot.id ? "/cg-scene-hotspot-active.webp" : "/cg-scene-hotspot.webp"} alt="" decoding="async" />
            </button>
          ))}
        </div>
      )}

      <aside className="scene-control-panel" aria-label="场景视角控制">
        <div className="scene-control-group">
          <h4><span>◇</span> 光线切换 <span>◇</span></h4>
          {narrativeSceneViews.slice(0, 2).map((view) => (
            <button key={view.id} type="button" className={activeId === view.id ? "is-active" : ""} aria-pressed={activeId === view.id} onClick={() => selectView(view.id)}>
              <span>{view.label}</span><i aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="scene-control-group scene-view-list">
          <h4><span>◇</span> 视角切换 <span>◇</span></h4>
          {narrativeSceneViews.slice(2).map((view) => (
            <button key={view.id} type="button" className={activeId === view.id ? "is-active" : ""} aria-pressed={activeId === view.id} onClick={() => selectView(view.id)}>
              <span>{view.label}</span><i aria-hidden="true" />
            </button>
          ))}
        </div>
      </aside>

      <div className="scene-preview-panel" aria-label="其他视角预览">
        <h4><span>◇</span> 其他视角预览 <span>◇</span></h4>
        <div className="scene-preview-row">
          <button type="button" className="scene-preview-arrow" aria-label="上一组预览" onClick={() => setPreviewPage(previewPage === 0 ? 1 : 0)}>‹</button>
          <div className="scene-preview-grid">
            {visiblePreviews.map((view) => (
              <button key={view.id} type="button" className={activeId === view.id ? "is-active" : ""} aria-label={view.label} aria-pressed={activeId === view.id} onClick={() => selectView(view.id)}>
                <img src={view.image} alt="" loading="lazy" decoding="async" /><ImageModuleGlow/><span>{view.label}</span>
              </button>
            ))}
          </div>
          <button type="button" className="scene-preview-arrow" aria-label="下一组预览" onClick={() => setPreviewPage(previewPage === 0 ? 1 : 0)}>›</button>
        </div>
      </div>
    </article>
  );
}
export default function CgSeriesPage() {
  return (
    <main className="cg-series-page">
      <div className="cg-series-fixed-bg" aria-hidden="true">
        <video autoPlay muted loop playsInline preload="metadata">
          <source src="/cg-series-hero.mp4" type="video/mp4" />
        </video>
      </div>
      <GlobalNav />
      <section className="case-hero shell">
        <p className="eyebrow">AI SERIES · CG DIRECTION</p>
        <h1>国漫 CG 精品剧视觉方向合集</h1>
        <div className="cg-hero-summary">
          <p>题材覆盖玄幻、末世、诡异与科幻，以多项目组合案例呈现角色、场景、海报与视频内容。</p>
          <p>负责美术定调、核心资产与部分分镜原画。</p>
        </div>
      </section>

      <section className="section shell cg-reveal">
        <div className="case-section-title"><span>01</span><h2>代表项目矩阵</h2><p>集中呈现六个代表项目的题材风格、职责范围与核心视觉资产。</p></div>
        <div className="series-matrix">
          {projects.map(([name, type, role, imageSrc, imagePosition], i) => (
            <article key={name}>
              <MediaPlaceholder label="" tone={i % 2 ? "silver" : "mono"} imageSrc={imageSrc} imageAlt={name} imagePosition={imagePosition} />
              <span>0{i + 1} · {type}</span>
              <h3>{name}</h3>
              <p>{role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell cg-reveal">
        <div className="case-section-title"><span>02</span><h2>核心角色</h2><p>两个代表项目的核心角色体系案例。</p></div>
        <div className="cg-character-grid">
          <article>
            <MediaPlaceholder label="" tone="silver" imageSrc="/cg-character-beast.webp" imageAlt="《开局自带四个绝美兽夫》核心角色设定" imagePosition="center" />
            <div className="cg-module-copy"><span>核心角色 · 项目案例</span><h3>开局自带四个绝美兽夫</h3></div>
          </article>
          <article>
            <MediaPlaceholder label="" tone="mono" imageSrc="/cg-character-heroines.webp" imageAlt="爆款项目女主角合集节日立牌" imagePosition="center" />
            <div className="cg-module-copy"><span>核心女角色 · 节日立牌</span><h3>爆款项目女主角合集</h3></div>
          </article>
        </div>
      </section><section className="section shell cg-reveal">
        <div className="case-section-title cg-narrative-heading">
          <span>03</span>
          <h2>叙事场景</h2>
          <p><strong>原来，她们才是主角</strong><em>东方玄幻 · 藏宝阁场景案例</em></p>
        </div>
        <NarrativeSceneExplorer />
      </section>
      <section className="section shell cg-reveal">
        <div className="case-section-title"><span>04</span><h2>分镜原画</h2><p>四个代表项目的重点集数分镜原画。</p></div>
        <div className="cg-storyboard-grid">
          {storyboardProjects.map((item, i) => (
            <article key={item.title}>
              <MediaPlaceholder label="" tone={i % 2 ? "silver" : "mono"} imageSrc={item.imageSrc} imageAlt={`${item.title}分镜原画`} imagePosition="center" />
              <div className="cg-module-copy"><span>分镜原画 · 项目案例</span><h3>{item.title}</h3></div>
            </article>
          ))}
        </div>
      </section><section className="section shell cg-reveal">
        <div className="case-section-title"><span>05</span><h2>海报与项目视觉</h2><p>展示项目主海报、角色海报及重点传播视觉。</p></div>
        <div className="poster-gallery">
          {posterItems.map((poster, i) => (
            <MediaPlaceholder
              key={poster.imageSrc}
              label=""
              tone={i % 2 ? "mono" : "silver"}
              imageSrc={poster.imageSrc}
              imageAlt={`项目海报 ${i + 1}`}
              imageFit={poster.imageFit}
              imagePosition={poster.imagePosition}
            />
          ))}
        </div>
      </section>
      <ProjectDirectionNav current="cg-series" />
      <ContactFooter />
    </main>
  );
}
