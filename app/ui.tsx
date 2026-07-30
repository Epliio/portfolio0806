import Link from "next/link";

export function GlobalNav({ solid = false }: { solid?: boolean }) {
  return (
    <header className={`nav ${solid ? "nav-solid" : ""}`}>
      <div className="nav-inner shell">
        <Link href="/" className="brand" aria-label="返回首页">
          <strong>HU YIDAN</strong><span>AI ART DIRECTOR</span>
        </Link>
        <nav aria-label="主导航">
          <Link href="/projects">项目</Link>
          <Link href="/art-direction">美术体系</Link>
          <Link href="/lab">视觉实验室</Link>
          <Link href="/about">关于我</Link>
        </nav>
        <a href="#contact" className="nav-contact">LET’S TALK <span>↗</span></a>
      </div>
    </header>
  );
}

export function SectionHead({ index, kicker, title, action }: {
  index: string; kicker: string; title: string; action?: { label: string; href: string };
}) {
  return (
    <div className="section-head">
      <div className="section-label"><span>{index}</span><p>{kicker}</p></div>
      <h2>{title.split("\n").map((line, i) => <span key={i}>{line}</span>)}</h2>
      {action && <Link href={action.href} className="arrow-link">{action.label} <span>↗</span></Link>}
    </div>
  );
}

export function MediaPlaceholder({ label, tone = "blue" }: { label: string; tone?: string }) {
  return <div className={`media-placeholder tone-${tone}`}><span>{label}</span><i /></div>;
}

export function ProjectCard({ href, index, title, subtitle, tags, result, tone, large = false }: {
  href: string; index: string; title: string; subtitle: string; tags: string[];
  result: string; tone: string; large?: boolean;
}) {
  return (
    <Link href={href} className={`project-card ${large ? "project-card-large" : ""}`}>
      <MediaPlaceholder label={`PROJECT VISUAL / ${index}`} tone={tone} />
      <div className="card-top"><span>{index}</span><b>↗</b></div>
      <div className="card-info">
        <p>{subtitle}</p><h3>{title}</h3>
        <div className="tag-row">{tags.map(t => <span key={t}>{t}</span>)}</div>
        <strong>{result}</strong>
      </div>
    </Link>
  );
}

export function PageHero({ kicker, title, intro, index }: {
  kicker: string; title: string; intro: string; index: string;
}) {
  return (
    <section className="page-hero shell">
      <div className="page-hero-index">{index} / PORTFOLIO</div>
      <p className="eyebrow">{kicker}</p>
      <h1>{title}</h1>
      <p className="page-intro">{intro}</p>
      <div className="page-line" />
    </section>
  );
}

export function ContactFooter() {
  return (
    <footer className="contact-screen" id="contact">
      <div className="shell contact-inner">
        <p className="eyebrow">AVAILABLE FOR SELECTED OPPORTUNITIES · HANGZHOU</p>
        <h2>保持联系<br />期待下一次合作</h2>
        <a className="contact-mail" href="mailto:291165298@qq.com">291165298@qq.com <span>↗</span></a>
        <div className="contact-bottom">
          <div><span>WECHAT / PHONE</span><strong>面试沟通时提供</strong></div>
          <div><span>ROLE</span><strong>AI 美术负责人 · AIGC 视觉负责人</strong></div>
          <div><span>© 2026</span><strong>HU YIDAN PORTFOLIO</strong></div>
        </div>
      </div>
    </footer>
  );
}
