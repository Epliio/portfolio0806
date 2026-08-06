"use client";

import { ContactFooter, GlobalNav, MediaPlaceholder, ProjectDirectionNav } from "../../ui";

const liveProjects = [
  {
    name: "开局讹上高冷皇叔",
    type: "内部精品剧",
    desc: "权谋古装女频剧",
    images: ["/live-huangshu-01.webp", "/live-huangshu-02.webp"],
  },
  {
    name: "饥荒年，我娇养了古代大将军",
    type: "古装项目",
    desc: "人物设定、时代氛围与叙事场景",
    images: ["/live-dajiangjun-01.webp", "/live-dajiangjun-02.webp"],
  },
  {
    name: "假千金，她是玄学大佬",
    type: "都市玄学",
    desc: "都市人物体系与玄学视觉概念",
    images: ["/live-jiaqianjin-01.webp", "/live-jiaqianjin-02.webp"],
  },
  {
    name: "昭明太子（文旅）",
    type: "文旅项目",
    desc: "地域文化语汇与历史人物概念",
    images: ["/live-zhaoming-01.webp", "/live-zhaoming-02.webp"],
  },
] as const;

export default function LiveActionPage() {
  return (
    <main className="live-action-page">
      <div className="live-action-fixed-bg" aria-hidden="true">
        <video autoPlay muted loop playsInline preload="metadata">
          <source src="/live-action-hero.mp4" type="video/mp4" />
        </video>
      </div>

      <GlobalNav />

      <section className="case-hero shell">
        <p className="eyebrow">AI SERIES · PHOTOREAL DIRECTION</p>
        <h1>仿真人项目视觉概念合集</h1>
        <p className="live-action-intro">
          项目覆盖古装、西幻、中式玄幻、修仙、都市、与文旅等多种叙事题材，展示核心人物设定、场景氛围及关键概念画面。 部分内容来自内部未上线项目，公开版本仅呈现可展示的美术资产。
        </p>
      </section>

      <section className="section shell live-action-archive">
        <div className="live-archive-title live-action-reveal">
          <h2>项目视觉档案</h2>
          <p>按项目呈现核心人物、叙事场景与前期概念资产。</p>
        </div>

        <div className="live-project-list">
          {liveProjects.map(({ name, type, desc, images }, index) => (
            <article className="live-action-reveal" key={name}>
              <div className="live-project-copy">
                <span>{type} · 部分资产展示</span>
                <h3>{name}</h3>
                <p>{desc}</p>
                <b>CONCEPT ARCHIVE / 0{index + 1}</b>
              </div>
              <div className="live-project-visuals">
                {images.map((imageSrc, imageIndex) => (
                  <MediaPlaceholder
                    key={imageSrc}
                    label=""
                    tone={imageIndex % 2 ? "silver" : "mono"}
                    imageSrc={imageSrc}
                    imageAlt={`${name}视觉概念图 ${imageIndex + 1}`}
                    imageFit="cover"
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProjectDirectionNav current="live-action" />
      <ContactFooter />
    </main>
  );
}
