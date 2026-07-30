import { ContactFooter, GlobalNav, MediaPlaceholder, PageHero } from "../ui";

export default function AboutPage() {
  return <main><GlobalNav solid />
    <PageHero index="04" kicker="ABOUT HU YIDAN" title="AI 美术负责人\n胡一丹" intro="视觉传达设计硕士，负责 AI 精品剧、游戏及商业内容的视觉定调、核心资产、团队生产与质量交付。" />
    <section className="section shell about-layout"><MediaPlaceholder label="PORTRAIT / WORKING MOMENT" tone="portrait"/><div><p className="lead">视觉传达设计硕士，3年+视觉内容项目经验，1年+ AI 精品剧、漫剧生产与美术管理经验。</p><p>熟悉二维动画、国漫 CG、仿真人等主流 AI 漫剧风格，能够根据题材、商业需求及目标平台完成风格判断、模型选择、视觉标准制定与质量审核。</p><div className="profile-meta"><div><span>LOCATION</span><strong>杭州</strong></div><div><span>EMAIL</span><strong>291165298@qq.com</strong></div><div><span>DIRECTION</span><strong>AI 美术负责人</strong></div></div></div></section>
    <section className="section shell"><div className="case-section-title"><span>EXPERIENCE</span><h2>职业经历</h2></div><div className="timeline">
      <div><time>2025.12 — 至今</time><h3>灵境 · AI 美术负责人</h3><p>负责精品剧、重点商业项目及游戏业务的整体美术方向、核心资产与最终质量交付。</p></div>
      <div><time>2025.03 — 2025.11</time><h3>灵境 · 制作组组长</h3><p>带领制作团队，搭建 AI 生产工作流并推进标准化、团队化生产。</p></div>
      <div><time>2023.08 — 2025.02</time><h3>武汉经开外国语高级中学</h3><p>信息技术教师 / 校宣传视频负责人，完成 50+ 部视频内容。</p></div>
    </div></section>
    <section className="section shell skill-columns">{["美术方向","AI 生产","叙事视觉","团队管理"].map((x,i)=><div key={x}><span>0{i+1}</span><h3>{x}</h3><p>{["风格判断 · 核心样板 · 角色场景体系","模型选型 · ComfyUI · LoRA · 一致性","场景调度 · 分镜原画 · 视觉叙事","任务拆解 · 培训 · 审核 · 资产沉淀"][i]}</p></div>)}</section>
    <ContactFooter />
  </main>
}
