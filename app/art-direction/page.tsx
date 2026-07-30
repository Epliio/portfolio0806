import { ContactFooter, GlobalNav, MediaPlaceholder, PageHero } from "../ui";

const systems = [
  ["01","方向判断","从题材、平台、受众和商业目标出发，确定风格边界与核心样板。"],
  ["02","生产标准","将角色、场景、镜头和一致性要求转化为团队可执行规范。"],
  ["03","质量审核","从叙事、视觉、AI问题和生产适配四个层级完成质量判断。"],
  ["04","团队与资产","通过流程、培训、标签体系和资产沉淀，让方法跨项目复用。"],
];

export default function ArtDirectionPage() {
  return <main><GlobalNav solid />
    <PageHero index="02" kicker="ART DIRECTION SYSTEM" title="AI 美术方向与\n生产体系" intro="覆盖视觉定调、核心样板、生产标准、团队协作、美术审核与资产沉淀。" />
    <section className="section shell system-list">{systems.map(([i,t,d])=><div className="system-row" key={i}><span>{i}</span><h2>{t}</h2><p>{d}</p><b>↘</b></div>)}</section>
    <section className="section shell"><div className="case-section-title"><span>01</span><h2>完整生产链路</h2><p>每个节点都有明确输入、责任人与交付标准。</p></div><div className="process">{["业务与剧本","视觉方向","核心样板","标准与拆解","团队生产","质量交付"].map((x,i)=><div key={x}><span>0{i+1}</span><strong>{x}</strong></div>)}</div></section>
    <section className="section shell audit-grid"><div><p className="eyebrow">QUALITY REVIEW</p><h2>四级美术审核</h2><p>围绕业务叙事、视觉质量、AI 常见问题与后续生产适配进行审核。</p></div><div className="audit-cards">{["业务与叙事","视觉质量","AI 常见问题","生产适配"].map((x,i)=><div key={x}><span>0{i+1}</span><h3>{x}</h3><p>{["角色身份 · 情绪 · 平台审美","构图 · 比例 · 光影 · 材质","身份漂移 · 结构 · 风格一致","画幅 · 动态空间 · 后续延展"][i]}</p></div>)}</div></section>
    <section className="section shell"><div className="case-section-title"><span>03</span><h2>资产库与生成 Skill</h2><p>将项目经验沉淀为可查询、可匹配、可复用的生产基础。</p></div><div className="visual-grid"><MediaPlaceholder label="ASSET TAXONOMY" tone="silver"/><MediaPlaceholder label="PROMPT STRUCTURE" tone="blue"/><MediaPlaceholder label="CHARACTER MATCHING" tone="amber"/></div></section>
    <section className="section shell result-panel"><p className="eyebrow">SYSTEM OUTCOME</p><h2>4000+ 套资产<br />99% 角色直出可用率</h2><p>内部项目验证人设制作效率提升 85%，并将成熟方法推进至新的生产链路。</p></section>
    <ContactFooter />
  </main>
}
