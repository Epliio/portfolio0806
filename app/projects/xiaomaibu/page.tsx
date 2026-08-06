"use client";

import { useEffect, useRef, useState } from "react";
import { ContactFooter, GlobalNav, MediaPlaceholder, ProjectDirectionNav } from "../../ui";
function CharacterLoraPreview() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [frameReady, setFrameReady] = useState(false);

  const holdFinalFrame = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    setFrameReady(false);
    if (Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = Math.max(0, video.duration - 0.04);
    }
  };

  const replayFromStart = () => {
    const video = videoRef.current;
    if (!video) return;
    setFrameReady(true);
    video.currentTime = 0;
    void video.play().catch(() => undefined);
  };

  return (
    <div
      className={`media-placeholder tone-silver hover-preview-card${frameReady ? " is-frame-ready" : ""}`}
      tabIndex={0}
      aria-label="播放角色lora（李九）视频预览"
      onMouseEnter={replayFromStart}
      onMouseLeave={holdFinalFrame}
      onFocus={replayFromStart}
      onBlur={holdFinalFrame}
    >
      <video
        ref={videoRef}
        className="hover-preview-video"
        muted
        playsInline
        preload="metadata"
        onLoadedMetadata={holdFinalFrame}
        onSeeked={() => setFrameReady(true)}
        onEnded={() => setFrameReady(true)}
      >
        <source src="/xiaomaibu-character-lora.mp4" type="video/mp4" />
      </video>
      <span>角色lora（李九）</span>
    </div>
  );
}

function StoryboardReveal() {
  return (
    <div className="media-placeholder tone-blue storyboard-reveal" tabIndex={0} aria-label="分镜草稿与最终原画对比">
      <img className="storyboard-reveal-image is-base" src="/xiaomaibu-bx-storyboard-draft.webp" alt="导演草稿分镜" loading="lazy" decoding="async" />
      <img className="storyboard-reveal-image is-final" src="/xiaomaibu-bx-storyboard-final.webp" alt="最终分镜原画" loading="lazy" decoding="async" />
      <span>分镜原画</span>
    </div>
  );
}

const processSteps = [
  { label: "剧本与需求", iconSrc: "/xiaomaibu-process-icon-01.webp" },
  { label: "核心样板", iconSrc: "/xiaomaibu-process-icon-02.webp" },
  { label: "参数与规范", iconSrc: "/xiaomaibu-process-icon-03.webp" },
  { label: "团队生产", iconSrc: "/xiaomaibu-process-icon-04.webp" },
  { label: "美术终审", iconSrc: "/xiaomaibu-process-icon-05.webp" },
  { label: "导演确认", iconSrc: "/xiaomaibu-process-icon-06.webp" },
  { label: "团队制作修改", iconSrc: "/xiaomaibu-process-icon-07.webp" },
  { label: "上线交付", iconSrc: "/xiaomaibu-process-icon-08.webp" },
];
export default function CasePage() {
  const supplementRef = useRef<HTMLElement | null>(null);
  const primaryBackgroundRef = useRef<HTMLVideoElement | null>(null);
  const secondaryBackgroundRef = useRef<HTMLVideoElement | null>(null);
  const [secondaryActive, setSecondaryActive] = useState(false);

  useEffect(() => {
    let animationFrame = 0;
    const updateBackground = () => {
      animationFrame = 0;
      const trigger = supplementRef.current;
      if (!trigger) return;
      setSecondaryActive(trigger.getBoundingClientRect().top <= window.innerHeight * 0.56);
    };
    const handleScroll = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateBackground);
    };

    updateBackground();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  useEffect(() => {
    const primary = primaryBackgroundRef.current;
    const secondary = secondaryBackgroundRef.current;
    if (secondaryActive) {
      primary?.pause();
      void secondary?.play().catch(() => undefined);
    } else {
      secondary?.pause();
      void primary?.play().catch(() => undefined);
    }
  }, [secondaryActive]);

  return (
    <main className="xiaomaibu-page">
      <div className="xiaomaibu-fixed-bg" aria-hidden="true">
        <video ref={primaryBackgroundRef} className={`xiaomaibu-bg-video${secondaryActive ? "" : " is-active"}`} autoPlay muted loop playsInline preload="metadata">
          <source src="/xiaomaibu-primary.mp4" type="video/mp4" />
        </video>
        <video ref={secondaryBackgroundRef} className={`xiaomaibu-bg-video${secondaryActive ? " is-active" : ""}`} muted loop playsInline preload="none">
          <source src="/xiaomaibu-supplement.mp4" type="video/mp4" />
        </video>
      </div>
      <GlobalNav />
      <section className="case-hero shell">
        <p className="eyebrow">CASE STUDY · AI ANIMATED SERIES</p>
        <h1>精品剧视觉方向与团队化生产</h1>
        <p>《我家小卖部开在修仙宗门禁地》</p>
        <p className="case-project-date">2025年11月</p>
        <div className="case-hero-details">
          <div className="case-hero-metrics">
            <div><span>ROLE</span><strong>制作组组长 / 核心美术</strong></div>
            <div className="case-hero-result"><span>RESULT</span><strong><em>3350万+</em><small>跨平台播放</small></strong></div>
          </div>
          <div className="case-hero-summary">
            <p>项目包含主要角色、场景、重点集数及全剧美术资产，制作团队由 <strong>9</strong> 人组成，其中包括 <strong>5</strong> 名导演。</p>
            <p>我负责视觉风格定调、核心样板、ComfyUI 工作流、人物与风格 LoRA、重点集数分镜原画以及最终美术审核。</p>
          </div>
        </div>
      </section>
      <section className="section shell">
        <div className="case-section-title"><span>01</span><h2>视觉方向与核心样板</h2><p>角色设定、叙事场景、材质与光影风格。</p></div>
        <div className="visual-grid">
          <MediaPlaceholder
            label="风格lora（部分）"
            tone="amber"
            imageSrc="/xiaomaibu-style-lora.webp"
            imageAlt="风格 lora 部分场景训练素材"
          />
          <CharacterLoraPreview />
          <MediaPlaceholder
            label="工作流"
            tone="blue"
            imageSrc="/xiaomaibu-workflow.webp"
            imageAlt="二维动画生产工作流"
          />
        </div>
      </section>
      <section className="section shell">
        <div className="case-section-title"><span>02</span><h2>从导演草稿到分镜原画</h2><p>导演草稿分镜与最终原画对比，呈现构图、空间、动作与镜头语言的再设计。</p></div>
        <div className="comparison">
          <div>
            <span>DIRECTOR&apos;S BOARD</span>
            <MediaPlaceholder
              label="STORYBOARD SKETCH"
              tone="mono"
              imageSrc="/xiaomaibu-storyboard-draft-01.webp"
              imageAlt="导演草稿分镜"
              imageFit="contain"
            />
          </div>
          <div className="decision">
            <span>ART DECISION</span>
            <p>根据背景空间和实际的画面视角，调整画面构图和透视；根据对动画模型的能力判断，补全部分镜头的尾帧内容。</p>
          </div>
          <div>
            <span>FINAL KEYFRAME</span>
            <MediaPlaceholder
              label="FINAL FRAME"
              tone="amber"
              imageSrc="/xiaomaibu-storyboard-final-01.webp"
              imageAlt="最终分镜原画"
              imageFit="contain"
            />
          </div>
        </div>
      </section>
      <section className="section shell">
        <div className="case-section-title"><span>03</span><h2>团队生产与质量闭环</h2><p>从核心样板、参数规范到团队生产与最终美术审核。</p></div>
        <div className="process">
          {processSteps.map((step, i) => (
            <div key={step.label} tabIndex={0}>
              <img className="process-icon" src={step.iconSrc} alt="" aria-hidden="true" loading="lazy" decoding="async" />
              <span>0{i + 1}</span>
              <strong>{step.label}</strong>
            </div>
          ))}
        </div>
      </section>
      <section ref={supplementRef} className="section shell case-supplement-trigger">
        <div className="case-section-title">
          <span>04</span>
          <h2>二维方向补充项目</h2>
          <p>展示内部项目的角色关系、二维造型语言、服装层级与叙事情绪。</p>
        </div>
        <div className="secondary-case">
          <div className="secondary-case-copy">
            <p className="eyebrow">INTERNAL PROJECT · NOT RELEASED</p>
            <h3>《陛下，臣妾真的把你当兄弟啊》</h3>
            <p>项目组组长，负责全剧美术定调、角色设计与叙事场景设计，同时制作部分重点集数分镜原画</p>
            <div className="tag-row"><span>二维动画</span><span>内部项目</span><span>美学探索</span></div>
          </div>
          <div className="secondary-case-gallery">
            <MediaPlaceholder
              label="风格lora（部分）"
              tone="silver"
              imageSrc="/xiaomaibu-bx-style-lora.webp"
              imageAlt="风格 lora 部分场景样本"
              imagePosition="left center"
            />
            <MediaPlaceholder
              label="角色（部分）"
              tone="mono"
              imageSrc="/xiaomaibu-bx-characters.webp"
              imageAlt="部分角色设计"
              imagePosition="left center"
            />
            <StoryboardReveal />
          </div>
        </div>
      </section>
      <ProjectDirectionNav current="xiaomaibu" />
      <ContactFooter />
    </main>
  );
}
