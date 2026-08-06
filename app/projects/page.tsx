"use client";

import Link from "next/link";
import { ContactFooter, GlobalNav, MediaPlaceholder, PageHero, ProjectCard } from "../ui";

const otherProjects = [
  ["史上最强师父", "CG精品剧 · 美术定调 / 重点集数", "6200万+播放"],
  ["让S级诡异996，我在末世横行霸道", "CG精品剧 · 角色 / 场景体系", "1410万+跨平台播放"],
  ["开局自带四个绝美兽夫", "CG精品剧 · 东方女频视觉体系", "580万+播放"],
  ["灭族之夜", "真人商业提案 · 仿真人视觉方案", "协同取得红果真人剧承制资格"],
];

const directions = [
  {
    index: "01",
    href: "/projects/xiaomaibu",
    title: "二维动画方向",
    desc: "二维角色造型、叙事场景、分镜原画与团队生产流程。",
    projects: "《我家小卖部开在修仙宗门禁地》 · 《陛下，臣妾真的把你当兄弟啊》",
    tone: "amber",
    imageSrc: "/projects-direction-2d.webp",
    imagePosition: "center 42%",
  },
  {
    index: "02",
    href: "/projects/cg-series",
    title: "国漫 CG 方向",
    desc: "玄幻、末世、诡异与科幻题材的角色、场景、海报与重点镜头。",
    projects: "《多杀我几次我就无敌了》等6个代表项目",
    tone: "silver",
    imageSrc: "/projects-direction-cg.webp",
    imagePosition: "center",
  },
  {
    index: "03",
    href: "/projects/live-action",
    title: "仿真人方向",
    desc: "内部精品剧与文旅项目的角色体系、叙事场景与前期视觉概念。",
    projects: "内部精品剧 · 文旅项目 · 商业提案",
    tone: "blue",
    imageSrc: "/projects-direction-live.webp",
    imagePosition: "center 38%",
  },
];

export default function ProjectsPage() {
  return (
    <main className="projects-page">
      <div className="projects-fixed-bg" aria-hidden="true">
        <video autoPlay muted loop playsInline preload="metadata">
          <source src="/projects-showreel.mp4" type="video/mp4" />
        </video>
      </div>
      <GlobalNav />
      <PageHero
        index="01"
        kicker="SELECTED PROJECTS"
        title={"AI 精品剧视觉方向案例"}
        intro="精品剧项目按二维动画、国漫 CG 与仿真人三类视觉方向呈现，涵盖视觉定调、核心资产、团队生产与质量交付。"
      />

      <section className="section shell projects-reveal">
        <div className="direction-head">
          <span>AI SERIES / THREE VISUAL DIRECTIONS</span>
          <p>精品剧视觉方向</p>
        </div>
        <div className="direction-grid">
          {directions.map((item) => (
            <Link className="direction-card" href={item.href} key={item.index}>
              <MediaPlaceholder label="" tone={item.tone} imageSrc={item.imageSrc} imageAlt={`${item.title}代表视觉`} imagePosition={item.imagePosition} />
              <div className="direction-card-body">
                
                <h2>{item.title}</h2>
                <p>{item.desc}</p>
                <strong>{item.projects}</strong>
                <b>查看方向案例</b>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section shell projects-reveal">
        <div className="case-section-title">
          <span>OTHER BUSINESS</span>
          <h2>跨媒介与生产体系</h2>
          <p>游戏美术、AI 资产体系与标准化生产实践。</p>
        </div>
        <div className="compact-project-grid cross-media-grid">
          <ProjectCard href="/projects/huichunyiguan" index="04" title="漫剧 IP 到游戏业务的视觉转化" subtitle="《回春医馆》小程序游戏" tags={["0—1", "游戏美术", "上线交付"]} result="3个月完成首版" tone="blue" imageSrc="/projects-game.webp" imageAlt="漫剧 IP 游戏视觉" imagePosition="center 38%" />
          <ProjectCard href="/art-direction" index="05" title="AI 美术中台与生产标准" subtitle="资产库 / 生成 Skill / SOP" tags={["4000+资产", "99%可用率", "85%提效"]} result="方法沉淀并推动复用" tone="silver" imageSrc="/projects-art-system.webp" imageAlt="AI 美术中台与生产标准视觉档案" imagePosition="center" />
        </div>
      </section>

      <section className="section shell projects-reveal">
        <div className="selected-work-heading">
          <span>OTHER SELECTED WORK</span>
          <h2>其他代表项目</h2>
        </div>
        <div className="selected-work-table">
          <div className="selected-work-table-head"><span>项目</span><span>负责内容</span><span>结果</span></div>
          {otherProjects.map(([name, role, result]) => (
            <div className="selected-work-row" key={name}>
              <h3>{name}</h3><p>{role}</p><strong>{result}</strong>
            </div>
          ))}
        </div>
      </section>
      <ContactFooter />
    </main>
  );
}
