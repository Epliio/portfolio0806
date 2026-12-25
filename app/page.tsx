"use client";

import Link from "next/link";
import BorderGlow from "./BorderGlow";
import { useEffect, useRef, useState } from "react";
import { ContactFooter, GlobalNav, MediaPlaceholder, ProjectCard, SectionHead } from "./ui";

const stats = [
  ["40+", "AI 精品剧项目"],
  ["1.33亿+", "代表项目累计播放"],
  ["7–9人", "跨职能团队统筹"],
  ["85%", "漫剧美术制作效率提升"],
];

const INTRO_REVEAL_TIME = 3.3;

export default function Home() {
  const [introRevealed, setIntroRevealed] = useState(false);
  const revealTimer = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (!introRevealed) {
      root.classList.add("intro-scroll-locked");
      body.classList.add("intro-scroll-locked");
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    } else {
      root.classList.remove("intro-scroll-locked");
      body.classList.remove("intro-scroll-locked");
    }

    return () => {
      if (revealTimer.current !== null) {
        window.clearTimeout(revealTimer.current);
      }
      root.classList.remove("intro-scroll-locked");
      body.classList.remove("intro-scroll-locked");
    };
  }, [introRevealed]);

  return (
    <main className={`home-page ${introRevealed ? "intro-ready" : "intro-locked"}`}>
      <div className={`home-fixed-bg${introRevealed ? " intro-revealed" : ""}`} aria-hidden="true">
        <video
          autoPlay
          muted
          playsInline
          preload="auto"
          onPlaying={(event) => {
            if (introRevealed) return;
            if (revealTimer.current !== null) {
              window.clearTimeout(revealTimer.current);
            }
            const delay = Math.max(0, (INTRO_REVEAL_TIME - event.currentTarget.currentTime) * 1000);
            revealTimer.current = window.setTimeout(() => {
              revealTimer.current = null;
              setIntroRevealed(true);
            }, delay);
          }}
          onTimeUpdate={(event) => {
            if (!introRevealed && event.currentTarget.currentTime >= INTRO_REVEAL_TIME) {
              if (revealTimer.current !== null) {
                window.clearTimeout(revealTimer.current);
                revealTimer.current = null;
              }
              setIntroRevealed(true);
            }
          }}
          onEnded={(event) => {
            const video = event.currentTarget;
            video.currentTime = Math.min(6.04, Math.max(0, video.duration - 0.1));
            void video.play();
          }}
        >
          <source src="/home-opening.mp4" type="video/mp4" />
        </video>
        <div className="home-fixed-fallback" />
      </div>
      <GlobalNav />
      <section className={`hero${introRevealed ? " intro-revealed" : ""}`}>
        <div className="hero-content shell">
          <div className="hero-copy-block">
            <p className="eyebrow">AI ART DIRECTION · VISUAL SYSTEM · 2026</p>
            <p className="hero-kicker">MY PRACTICE</p>
            <h1><span>ART</span><span>DIRECTION</span></h1>
            <p className="hero-copy">
              胡一丹，AI 美术负责人。负责精品剧、游戏与商业内容的视觉定调、
              核心资产、团队生产与质量交付。
            </p>
            <div className="hero-actions">
              <Link className="round-button" href="/projects"><span>→</span></Link>
              <Link className="text-link" href="/projects">查看精选项目</Link>
            </div>
          </div>
        </div>
        <div className="hero-index shell">
          <span>01</span><i /><span>SCROLL TO EXPLORE</span><span>05</span>
        </div>
      </section>

      <section className="section shell intro-grid" id="profile">
        <div>
          <SectionHead index="01" kicker="PROFILE" title="AI 美术方向与视觉生产管理" />
          <div className="portrait-frame">
            <MediaPlaceholder label="" tone="portrait" imageSrc="/profile-portrait.webp" imageAlt="胡一丹人物照" imageFit="contain" glow />
          </div>
        </div>
        <div className="profile-copy">
          <p className="lead">
            视觉传达设计硕士，3 年+视觉内容项目经验、1 年+ AI 精品剧与漫剧生产及美术管理经验。
          </p>
          <p>
            现任乐畅互动GS杭州AI美术负责人，独立负责杭州部门60+人团队、11个制作组的海外精品剧/批量剧项目视觉统筹、美术指导及质量审核，具备部门美术生产标准与资产管理体系从0到1建设经验。
          </p>
          <div className="profile-meta">
            <div><span>LOCATION</span><strong>杭州，中国</strong></div>
            <div><span>FOCUS</span><strong>AI Art Direction</strong></div>
            <div><span>EMAIL</span><strong>291165298@qq.com</strong></div>
          </div>
          <div className="stats-grid">
            {stats.map(([value, label]) => (
              <div className="stat" key={label}><strong>{value}</strong><p>{label}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" id="projects">
        <SectionHead index="02" kicker="SELECTED WORK" title="精选项目与视觉方向案例" action={{ label: "查看全部项目", href: "/projects" }} />
        <div className="project-grid">
          <ProjectCard
            href="/projects/xiaomaibu"
            index="01"
            title="精品剧视觉方向与团队化生产"
            subtitle="《我家小卖部开在修仙宗门禁地》"
            tags={["视觉定调", "9人团队", "AI工作流"]}
            result="3350万+ 跨平台播放"
            tone="amber"
            imageSrc="/project-xiaomaibu.webp"
            imageAlt="精品剧二维角色视觉"
            imagePosition="center 20%"
            glow
          />
          <ProjectCard
            href="/projects/huichunyiguan"
            index="02"
            title="漫剧 IP 到游戏业务的视觉转化"
            subtitle="《回春医馆》小程序游戏"
            tags={["0—1业务", "游戏美术", "跨团队协作"]}
            result="3个月完成首版上线"
            tone="blue"
            imageSrc="/project-huichun.webp"
            imageAlt="漫剧 IP 游戏角色视觉"
            imagePosition="center"
            glow
          />
          <ProjectCard
            href="/art-direction"
            index="03"
            title="AI 美术中台与生产标准"
            subtitle="从资产库到角色生成 Skill"
            tags={["4000+资产", "质量标准", "效率提升"]}
            result="美术资产直出可用率 99%"
            tone="silver"
            imageSrc="/home-art-system-card.webp"
            imageAlt="AI 美术资产场景视觉"
            imagePosition="center"
            glow
          />
        </div>
      </section>

      <section className="section shell gateways">
        <SectionHead index="03" kicker="PRACTICE & RESEARCH" title="项目实践与视觉体系" />
        <div className="gateway-grid">
          <Link href="/projects" className="gateway gateway-projects">
            <BorderGlow className="home-image-glow" glowRadius={76} glowIntensity={1.9} edgeSensitivity={14} coneSpread={38} />
            <img className="gateway-bg-image" src="/gateway-projects.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <div><p>PROJECTS</p><h3>项目</h3><span>视觉定调 · 生产组织 · 最终交付</span></div>
            <b>↗</b>
          </Link>
          <Link href="/art-direction" className="gateway gateway-system">
            <BorderGlow className="home-image-glow" glowRadius={76} glowIntensity={1.9} edgeSensitivity={14} coneSpread={38} />
            <img className="gateway-bg-image" src="/home-gateway-art-system.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <div><p>ART DIRECTION</p><h3>美术体系</h3><span>方法 · 标准 · 审核 · 团队</span></div>
            <b>↗</b>
          </Link>
          <Link href="/lab" className="gateway gateway-lab">
            <BorderGlow className="home-image-glow" glowRadius={76} glowIntensity={1.9} edgeSensitivity={14} coneSpread={38} />
            <img className="gateway-bg-image" src="/home-gateway-lab.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" />
            <div><p>VISUAL LAB</p><h3>视觉实验室</h3><span>风格 · 角色 · 镜头 · 情绪</span></div>
            <b>↗</b>
          </Link>
        </div>
      </section>

      <section className="section shell lab-preview">
        <SectionHead index="04" kicker="VISUAL LAB" title="个人风格与视觉探索" action={{ label: "进入视觉实验室", href: "/lab" }} />
        <div className="lab-strip">
          {[
            { index: "01", title: "风格化角色设计实验", image: "/home-lab-style.webp" },
            { index: "02", title: "光影与情绪研究", image: "/home-lab-lighting.webp" },
            { index: "03", title: "电影空间叙事探索", image: "/home-lab-space.webp" },
          ].map((item) => (
            <Link href="/lab" className="lab-tile" key={item.title}>
              <MediaPlaceholder label="" tone="mono" imageSrc={item.image} imageAlt={item.title} glow />
              <div><span>{item.index}</span><h3>{item.title}</h3></div>
            </Link>
          ))}
        </div>
      </section>

      <ContactFooter />
    </main>
  );
}
