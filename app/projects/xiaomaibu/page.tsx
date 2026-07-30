import { ContactFooter, GlobalNav, MediaPlaceholder } from "../../ui";

export default function CasePage() {
  return (
    <main><GlobalNav solid />
      <section className="case-hero shell">
        <p className="eyebrow">CASE STUDY · AI ANIMATED SERIES</p>
        <h1>精品剧视觉方向<br />与团队化生产</h1>
        <p>《我家小卖部开在修仙宗门禁地》</p>
        <MediaPlaceholder label="HERO FILM / KEY VISUAL" tone="amber" />
      </section>
      <section className="shell case-facts">
        {[["ROLE","制作组组长 / 核心美术"],["TEAM","9人，其中5名导演"],["SCOPE","视觉定调 · 资产 · 原画 · 工作流"],["RESULT","3350万+跨平台播放"]].map(([a,b])=><div key={a}><span>{a}</span><strong>{b}</strong></div>)}
      </section>
      <section className="section shell case-two-col">
        <div><p className="eyebrow">01 / PROJECT SCOPE</p><h2>二维视觉方向与<br />团队生产流程</h2></div>
        <div className="body-copy"><p>项目包含主要角色、场景、重点集数及全剧美术资产，制作团队由 9 人组成，其中包括 5 名导演。</p><p>我负责视觉风格定调、核心样板、ComfyUI 工作流、人物与风格 LoRA、重点集数分镜原画以及最终美术审核。</p></div>
      </section>
      <section className="section shell">
        <div className="case-section-title"><span>02</span><h2>视觉方向与核心样板</h2><p>角色设定、叙事场景、材质与光影风格。</p></div>
        <div className="visual-grid"><MediaPlaceholder label="KEY CHARACTER" tone="amber"/><MediaPlaceholder label="NARRATIVE ENVIRONMENT" tone="silver"/><MediaPlaceholder label="STYLE SYSTEM" tone="blue"/></div>
      </section>
      <section className="section shell">
        <div className="case-section-title"><span>03</span><h2>从导演草稿到分镜原画</h2><p>导演草稿分镜与最终原画对比，呈现构图、空间、动作与特效设计。</p></div>
        <div className="comparison">
          <div><span>DIRECTOR'S BOARD</span><MediaPlaceholder label="STORYBOARD SKETCH" tone="mono"/></div>
          <div className="decision"><span>ART DECISION</span><p>压低机位，强化前中后景；扩大攻击特效占比，建立明确力量关系，并为动态延展预留空间。</p></div>
          <div><span>FINAL KEYFRAME</span><MediaPlaceholder label="FINAL FRAME" tone="amber"/></div>
        </div>
      </section>
      <section className="section shell">
        <div className="case-section-title"><span>04</span><h2>团队生产与质量闭环</h2><p>从核心样板、参数规范到团队生产与最终美术审核。</p></div>
        <div className="process">{["剧本与需求","核心样板","参数与规范","团队批量生产","美术终审","上线交付"].map((x,i)=><div key={x}><span>0{i+1}</span><strong>{x}</strong></div>)}</div>
      </section>
      <section className="section shell result-panel"><p className="eyebrow">05 / OUTCOME</p><h2>抖音 2600万+<br/>腾讯 750万+</h2><p>完成全剧主要角色、场景及重点集数资产，工作流与参数规范交付团队复用。</p></section>
      <section className="section shell">
        <div className="case-section-title">
          <span>06</span>
          <h2>二维方向补充项目</h2>
          <p>展示内部项目的角色关系、二维造型语言、服装层级与叙事情绪。</p>
        </div>
        <div className="secondary-case">
          <div className="secondary-case-copy">
            <p className="eyebrow">INTERNAL PROJECT · NOT RELEASED</p>
            <h3>《陛下，臣妾真的把你当兄弟啊》</h3>
            <p>负责角色方向、二维造型语言、服装层级与叙事场景设计。</p>
            <div className="tag-row"><span>二维动画</span><span>内部项目</span><span>美学探索</span></div>
          </div>
          <div className="secondary-case-gallery">
            <MediaPlaceholder label="CHARACTER DUO" tone="silver" />
            <MediaPlaceholder label="STYLE FRAME" tone="mono" />
            <MediaPlaceholder label="NARRATIVE SCENE" tone="blue" />
          </div>
        </div>
      </section>
      <ContactFooter />
    </main>
  );
}
