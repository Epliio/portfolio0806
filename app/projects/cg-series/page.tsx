import { ContactFooter, GlobalNav, MediaPlaceholder } from "../../ui";

const projects = [
  ["多杀我几次我就无敌了", "玄幻 / 动作", "美术定调 · 重点集数 · 打斗特效"],
  ["开局自带四个绝美兽夫", "东方幻想", "角色体系 · 场景设计 · 视觉审核"],
  ["让S级诡异996，我在末世横行霸道", "末世 / 诡异", "角色与场景体系 · 氛围定调"],
  ["头号玩家：我有神级赛车系统", "现代 / 赛车", "载具视觉 · 速度感镜头 · 特效"],
  ["史上最强师父", "玄幻 / 动作", "重点集数原画 · 海报 · 质量交付"],
  ["吞噬星空（番外）", "商业剧 / 科幻", "角色 · 场景 · 概念资产提案"],
];

export default function CgSeriesPage() {
  return (
    <main>
      <GlobalNav solid />
      <section className="case-hero shell">
        <p className="eyebrow">AI SERIES · CG DIRECTION</p>
        <h1>国漫 CG 精品剧<br />视觉方向合集</h1>
        <p>涵盖玄幻、末世、诡异、现代赛车与科幻题材的角色、场景、海报及重点镜头。</p>
        <MediaPlaceholder label="CG SERIES / SHOWREEL" tone="silver" />
      </section>

      <section className="shell case-facts">
        {[["TYPE","玄幻 · 末世 · 诡异 · 科幻"],["ROLE","美术定调 / 核心资产 / 终审"],["FORMAT","多项目组合案例"],["OUTPUT","角色 · 场景 · 海报 · 视频"]].map(([a,b])=><div key={a}><span>{a}</span><strong>{b}</strong></div>)}
      </section>

      <section className="section shell">
        <div className="case-section-title"><span>01</span><h2>代表项目矩阵</h2><p>集中呈现六个代表项目的题材风格、职责范围与核心视觉资产。</p></div>
        <div className="series-matrix">
          {projects.map(([name,type,role],i)=>(
            <article key={name}>
              <MediaPlaceholder label={`PROJECT ${String(i+1).padStart(2,"0")} / KEY FRAME`} tone={i%2 ? "silver" : "mono"} />
              <span>0{i+1} · {type}</span>
              <h3>{name}</h3>
              <p>{role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell">
        <div className="case-section-title"><span>02</span><h2>核心角色与叙事场景</h2><p>展示角色群像、核心人物、叙事场景、动作原画与环境细节。</p></div>
        <div className="portfolio-gallery gallery-five">
          <MediaPlaceholder label="CHARACTER SYSTEM" tone="silver" />
          <MediaPlaceholder label="HERO CHARACTER" tone="mono" />
          <MediaPlaceholder label="NARRATIVE SCENE" tone="blue" />
          <MediaPlaceholder label="ACTION KEYFRAME" tone="silver" />
          <MediaPlaceholder label="ENVIRONMENT DETAIL" tone="mono" />
        </div>
      </section>

      <section className="section shell">
        <div className="case-section-title"><span>03</span><h2>海报与项目视觉</h2><p>展示项目主海报、角色海报及重点传播视觉。</p></div>
        <div className="poster-gallery">
          {["POSTER 01","POSTER 02","POSTER 03","POSTER 04"].map((x,i)=><MediaPlaceholder key={x} label={x} tone={i%2 ? "mono" : "silver"} />)}
        </div>
      </section>

      <section className="section shell">
        <div className="case-section-title"><span>04</span><h2>视频片段与重点镜头</h2><p>精选动作、角色登场与场景调度片段，呈现镜头原画及最终画面。</p></div>
        <div className="clip-grid">
          {["动作与特效","角色登场","场景调度"].map((x,i)=>(
            <article key={x}>
              <div className="clip-frame"><MediaPlaceholder label={`VIDEO CLIP 0${i+1}`} tone={i===1?"mono":"silver"} /><button aria-label={`播放${x}`}>▶</button></div>
              <span>00:{12+i*4}</span><h3>{x}</h3><p>项目片段 · 镜头原画 / 动态效果 / 最终画面</p>
            </article>
          ))}
        </div>
      </section>
      <ContactFooter />
    </main>
  );
}
