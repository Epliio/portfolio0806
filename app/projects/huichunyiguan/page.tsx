"use client";

import { useRef } from "react";
import { ContactFooter, GlobalNav, ImageModuleGlow, MediaPlaceholder, ProjectDirectionNav } from "../../ui";

const characters = [
  { name: "阿莲", primary: "/huichun-alian-01.webp", hover: "/huichun-alian-02.webp" },
  { name: "春梅", primary: "/huichun-chunmei-01.webp", hover: "/huichun-chunmei-02.webp" },
  { name: "李瓶儿", primary: "/huichun-lipinger-01.webp", hover: "/huichun-lipinger-02.webp" },
  { name: "杰西卡（新增客人）", primary: "/huichun-jessica.webp" },
  { name: "小咪（新增客人）", primary: "/huichun-xiaomi.webp" },
  { name: "庆儿（新增客人）", primary: "/huichun-qinger.webp" },
] as const;
const welfareAssets = [
  "/huichun-welfare-01.webp",
  "/huichun-welfare-02.webp",
  "/huichun-welfare-03.webp",
  "/huichun-welfare-04.webp",
  "/huichun-welfare-05.webp",
  "/huichun-welfare-06.webp",
] as const;
function HoverVideo({ src, label, loop = false }: { src: string; label: string; loop?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const reset = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play();
  };

  return (
    <article className="huichun-romance-card" tabIndex={0} onMouseEnter={play} onMouseLeave={reset} onFocus={play} onBlur={reset}>
      <div className="huichun-romance-media">
        <video ref={videoRef} src={src} muted playsInline preload="auto" loop={loop} onEnded={reset} onLoadedData={reset} />
      </div>
      <p>{label}</p>
    </article>
  );
}

export default function GameCasePage() {
  return (
    <main className="huichun-page">
      <div className="huichun-fixed-bg" aria-hidden="true">
        <video autoPlay muted loop playsInline preload="metadata">
          <source src="/huichun-background.mp4" type="video/mp4" />
        </video>
      </div>

      <GlobalNav />

      <section className="case-hero shell huichun-hero huichun-reveal">
        <p className="eyebrow">CASE STUDY · GAME ART DIRECTION</p>
        <h1>漫剧 IP 衍生游戏美术设计</h1>
        <p className="huichun-subtitle">《回春医馆》小程序游戏</p>
        <p className="huichun-summary">
          项目采用“二合+三消＋室内放置”玩法，需要将漫剧原有视觉资产和剧情转化为适合游戏界面、剧情表现与持续扩展的角色和场景系统。我负责整体美术风格定调、核心角色与游戏动线图设计，并与策划、开发团队协同在3个月内以较低的成本完成从0-1的上线交付。
        </p>
      </section>

      <section className="section shell huichun-section huichun-reveal">
        <div className="case-section-title">
          <span>01</span>
          <h2>IP视觉转化</h2>
          <p>漫剧角色与视觉语言向可持续扩展的游戏角色系统转化。</p>
        </div>
        <div className="huichun-character-grid">
          {characters.map(({ name, primary, ...character }) => (
            <article className={"hover" in character ? "has-hover-image" : ""} key={name} tabIndex={0}>
              <div className="huichun-character-media">
                <img className="huichun-character-image is-primary" src={primary} alt={`${name}角色形象`} loading="lazy" decoding="async" />
                {"hover" in character && character.hover ? (
                  <img className="huichun-character-image is-hover" src={character.hover} alt={`${name}悬停角色形象`} loading="lazy" decoding="async" />
                ) : null}<ImageModuleGlow/>
              </div>
              <p>{name}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell huichun-section huichun-reveal">
        <div className="case-section-title huichun-wide-title">
          <span>02</span>
          <h2>福利向未上线版本</h2>
          <p>仅呈现可展示的美术资产</p>
        </div>
        <div className="huichun-welfare-grid">
          {welfareAssets.map((imageSrc, index) => (
            <MediaPlaceholder
              key={imageSrc}
              label=""
              tone="silver"
              imageSrc={imageSrc}
              imageAlt={`福利向版本视觉资产 ${index + 1}`}
              imageFit="cover"
            />
          ))}
        </div>
      </section>

      <section className="section shell huichun-section huichun-reveal">
        <div className="case-section-title huichun-wide-title">
          <span>03</span>
          <h2>恋爱向已上线版本</h2>
          <p>剧情向恋爱互动小游戏</p>
        </div>
        <div className="huichun-romance-grid">
          <HoverVideo src="/huichun-story-video.mp4" label="主线视频（部分）" />
          <HoverVideo src="/huichun-reward-video.mp4" label="奖励视频（部分）" loop />
          <article className="huichun-romance-card" tabIndex={0}>
            <div className="huichun-romance-media">
              <img src="/huichun-gallery.webp" alt="游戏角色图鉴" loading="lazy" decoding="async" /><ImageModuleGlow/>
            </div>
            <p>图鉴</p>
          </article>
        </div>
      </section>

      <ProjectDirectionNav current="huichunyiguan" />
      <ContactFooter />
    </main>
  );
}
