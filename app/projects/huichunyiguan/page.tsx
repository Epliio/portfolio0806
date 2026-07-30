import { ContactFooter, GlobalNav, MediaPlaceholder } from "../../ui";

export default function GameCasePage() {
  return (
    <main><GlobalNav solid />
      <section className="case-hero shell">
        <p className="eyebrow">CASE STUDY · GAME ART DIRECTION</p>
        <h1>漫剧 IP 衍生<br />游戏美术设计</h1>
        <p>《回春医馆》小程序游戏</p><MediaPlaceholder label="GAME KEY VISUAL / TRAILER" tone="blue" />
      </section>
      <section className="shell case-facts">
        {[["ROLE","游戏美术方向 / 核心资产"],["TEAM","9人跨职能团队"],["DURATION","3个月"],["RESULT","从0到1完成首版上线"]].map(([a,b])=><div key={a}><span>{a}</span><strong>{b}</strong></div>)}
      </section>
      <section className="section shell case-two-col"><div><p className="eyebrow">01 / MISSION</p><h2>漫剧 IP 的<br />游戏视觉转化</h2></div><div className="body-copy"><p>项目采用“三消＋室内放置”玩法，需要将漫剧原有视觉资产转化为适合游戏界面、剧情表现与持续扩展的角色和场景系统。</p><p>我负责整体美术风格、核心角色与剧情场景，并与策划、开发团队协同完成上线交付。</p></div></section>
      <section className="section shell"><div className="case-section-title"><span>02</span><h2>IP 视觉转化</h2><p>漫剧角色、场景与剧情内容向游戏资产转化。</p></div><div className="visual-grid"><MediaPlaceholder label="ORIGINAL IP" tone="mono"/><MediaPlaceholder label="GAME CHARACTER" tone="blue"/><MediaPlaceholder label="INTERIOR SCENE" tone="silver"/></div></section>
      <section className="section shell"><div className="case-section-title"><span>03</span><h2>跨团队落地</h2><p>美术方向、玩法需求和开发实现并行推进。</p></div><div className="process">{["IP拆解","风格定调","核心资产","玩法适配","开发接入","首版上线"].map((x,i)=><div key={x}><span>0{i+1}</span><strong>{x}</strong></div>)}</div></section>
      <ContactFooter />
    </main>
  );
}
