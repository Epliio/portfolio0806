import Link from "next/link";
import { ContactFooter, GlobalNav, MediaPlaceholder, ProjectCard, SectionHead } from "./ui";

const stats = [
  ["40+", "AI 精品剧项目"],
  ["1.33亿+", "代表项目累计播放"],
  ["7–9人", "跨职能团队统筹"],
  ["85%", "人设制作效率提升"],
];

export default function Home() {
  return (
    <main className="home-page">
      <div className="home-fixed-bg" aria-hidden="true">
        <video autoPlay muted loop playsInline>
          <source src="/hero-reel.mp4" type="video/mp4" />
        </video>
        <div className="home-fixed-fallback" />
      </div>
      <GlobalNav />
      <section className="hero">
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
          <SectionHead index="01" kicker="PROFILE" title="AI 美术方向与\n视觉生产管理" />
          <div className="portrait-frame">
            <MediaPlaceholder label="PORTRAIT / WORKING PORTRAIT" tone="portrait" />
          </div>
        </div>
        <div className="profile-copy">
          <p className="lead">
            视觉传达设计硕士，3 年+视觉内容项目经验、1 年+ AI 精品剧与漫剧生产及美术管理经验。
          </p>
          <p>
            现任灵境 AI 美术负责人，负责精品剧、重点商业项目与游戏业务的视觉方向。
            我的工作从题材判断与核心样板开始，延伸至生产标准、团队协作、质量审核及最终交付。
          </p>
          <div className="profile-meta">
            <div><span>LOCATION</span><strong>杭州，中国</strong></div>
            <div><span>FOCUS</span><strong>AI Art Direction</strong></div>
            <div><span>EMAIL</span><strong>291165298@qq.com</strong></div>
          </div>
          <Link className="arrow-link" href="/about">完整经历与能力结构 <span>↗</span></Link>
        </div>
        <div className="stats-grid">
          {stats.map(([value, label], i) => (
            <div className="stat" key={label}><span>0{i + 1}</span><strong>{value}</strong><p>{label}</p></div>
          ))}
        </div>
      </section>

      <section className="section shell" id="projects">
        <SectionHead index="02" kicker="SELECTED WORK" title="精选项目与\n视觉方向案例" action={{ label: "查看全部项目", href: "/projects" }} />
        <div className="project-grid">
          <ProjectCard
            href="/projects/xiaomaibu"
            index="01"
            title="精品剧视觉方向与团队化生产"
            subtitle="《我家小卖部开在修仙宗门禁地》"
            tags={["视觉定调", "9人团队", "AI工作流"]}
            result="3350万+ 跨平台播放"
            tone="amber"
            large
          />
          <ProjectCard
            href="/projects/huichunyiguan"
            index="02"
            title="漫剧 IP 到游戏业务的视觉转化"
            subtitle="《回春医馆》小程序游戏"
            tags={["0—1业务", "游戏美术", "跨团队协作"]}
            result="3个月完成首版上线"
            tone="blue"
          />
          <ProjectCard
            href="/art-direction"
            index="03"
            title="AI 美术中台与生产标准"
            subtitle="从资产库到角色生成 Skill"
            tags={["4000+资产", "质量标准", "效率提升"]}
            result="角色直出可用率 99%"
            tone="silver"
          />
        </div>
      </section>

      <section className="section shell gateways">
        <SectionHead index="03" kicker="PRACTICE & RESEARCH" title="项目实践与\n视觉体系" />
        <div className="gateway-grid">
          <Link href="/projects" className="gateway gateway-projects">
            <span className="gateway-no">01</span>
            <div><p>PROJECTS</p><h3>项目</h3><span>视觉定调 · 生产组织 · 最终交付</span></div>
            <b>↗</b>
          </Link>
          <Link href="/art-direction" className="gateway gateway-system">
            <span className="gateway-no">02</span>
            <div><p>ART DIRECTION</p><h3>美术体系</h3><span>方法 · 标准 · 审核 · 团队</span></div>
            <b>↗</b>
          </Link>
          <Link href="/lab" className="gateway gateway-lab">
            <span className="gateway-no">03</span>
            <div><p>VISUAL LAB</p><h3>视觉实验室</h3><span>风格 · 叙事 · 材质 · 边界</span></div>
            <b>↗</b>
          </Link>
        </div>
      </section>

      <section className="section shell lab-preview">
        <SectionHead index="04" kicker="VISUAL LAB" title="个人风格与\n视觉探索" action={{ label: "进入视觉实验室", href: "/lab" }} />
        <div className="lab-strip">
          {[
            ["01", "东方幻想的非传统表达", "低饱和材质与局部暖光"],
            ["02", "二维角色与电影光影", "真实感边界研究"],
            ["03", "怪诞叙事中的空间压迫", "场景与镜头实验"],
          ].map(([i, t, d], n) => (
            <Link href="/lab" className="lab-tile" key={t}>
              <MediaPlaceholder label={`STYLE STUDY ${i}`} tone={["lab-red", "lab-blue", "lab-mono"][n]} />
              <div><span>{i}</span><h3>{t}</h3><p>{d}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <ContactFooter />
    </main>
  );
}
