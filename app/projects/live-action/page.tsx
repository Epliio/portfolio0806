import { ContactFooter, GlobalNav, MediaPlaceholder } from "../../ui";

const liveProjects = [
  ["开局讹上高冷皇叔", "内部精品剧", "人物关系与古装写实视觉体系"],
  ["相思引·昭明", "文旅项目", "地域文化语汇与叙事人物概念"],
  ["文具店通古今，我靠字典让太子名垂青史", "文旅项目", "古今双时空角色与场景体系"],
  ["其他未上线精品剧", "内部项目", "前期角色、场景与核心概念资产"],
];

export default function LiveActionPage() {
  return (
    <main>
      <GlobalNav solid />
      <section className="case-hero shell">
        <p className="eyebrow">AI SERIES · PHOTOREAL DIRECTION</p>
        <h1>仿真人项目<br />视觉概念合集</h1>
        <p>内部精品剧与文旅项目的角色设定、叙事场景及前期视觉方案。</p>
        <MediaPlaceholder label="PHOTOREAL SERIES / CONCEPT REEL" tone="mono" />
      </section>

      <section className="shell case-facts">
        {[["STATUS","内部 / 未上线项目"],["FOCUS","前期美术概念与提案"],["ROLE","视觉方向 / 核心资产"],["DISCLOSURE","脱敏展示"]].map(([a,b])=><div key={a}><span>{a}</span><strong>{b}</strong></div>)}
      </section>

      <section className="section shell case-two-col">
        <div><p className="eyebrow">VISUAL SCOPE</p><h2>角色、场景与<br/>前期视觉方案</h2></div>
        <div className="body-copy"><p>项目覆盖古装、文旅与时空叙事题材，展示核心人物设定、角色关系、场景氛围及关键概念画面。</p><p>部分内容来自内部未上线项目，公开版本仅呈现可展示的美术资产。</p></div>
      </section>

      <section className="section shell">
        <div className="case-section-title"><span>01</span><h2>项目视觉档案</h2><p>按项目呈现核心角色、叙事场景与概念资产。</p></div>
        <div className="live-project-list">
          {liveProjects.map(([name,type,desc],i)=>(
            <article key={name}>
              <div className="live-project-copy"><span>0{i+1} · {type} · 未上线</span><h3>{name}</h3><p>{desc}</p><b>CONCEPT ARCHIVE ↗</b></div>
              <div className="live-project-visuals">
                <MediaPlaceholder label="KEY CHARACTER" tone="mono" />
                <MediaPlaceholder label="NARRATIVE SCENE" tone="silver" />
                <MediaPlaceholder label="CONCEPT DETAIL" tone="blue" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell">
        <div className="case-section-title"><span>02</span><h2>视觉内容构成</h2><p>从项目方向、人物体系、叙事场景与概念画面四个维度呈现。</p></div>
        <div className="evidence-grid">
          {[
            ["项目方向","题材、时代背景与整体视觉风格"],
            ["人物体系","角色身份、关系与造型层级"],
            ["叙事场景","空间、人物调度与情绪氛围"],
            ["概念画面","重点场景与核心视觉呈现"],
          ].map(([t,d],i)=><div key={t}><span>0{i+1}</span><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>
      <ContactFooter />
    </main>
  );
}
