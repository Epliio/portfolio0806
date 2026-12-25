import Link from "next/link";
import BorderGlow from "./BorderGlow";
import SpecularButton from "./SpecularButton";

export function ImageModuleGlow({ borderRadius = 18, glowRadius = 70, glowIntensity = 1.85, edgeSensitivity = 14 }: { borderRadius?: number; glowRadius?: number; glowIntensity?: number; edgeSensitivity?: number }) {
  return <BorderGlow className="inner-page-image-glow" borderRadius={borderRadius} glowRadius={glowRadius} glowIntensity={glowIntensity} edgeSensitivity={edgeSensitivity} coneSpread={36} />;
}

export function GlobalNav({ solid = false }: { solid?: boolean }) {
  return (
    <header className={`nav ${solid ? "nav-solid" : ""}`}>
      <div className="nav-inner shell">
        <Link href="/" className="brand" aria-label="返回首页">
          <strong>HU YIDAN</strong><span>AI ART DIRECTOR</span>
        </Link>
        <nav aria-label="主导航">
          <div className="nav-project-menu">
            <Link href="/projects" className="nav-menu-trigger" aria-haspopup="true">
              项目 <span className="nav-caret" aria-hidden="true" />
            </Link>
            <div className="nav-dropdown" aria-label="项目分类">
              <Link href="/projects/xiaomaibu">二维动画方向</Link>
              <Link href="/projects/cg-series">国漫 CG 方向</Link>
              <Link href="/projects/live-action">国内仿真人方向</Link>
              <Link href="/projects/huichunyiguan">漫剧游戏方向</Link>
            </div>
          </div>
          <Link href="/art-direction">美术体系</Link>
          <Link href="/lab">视觉实验室</Link>
        </nav>
        <SpecularButton href="#contact" className="nav-contact">LET&apos;S TALK</SpecularButton>
      </div>
    </header>
  );
}

export function SectionHead({ index, kicker, title, action }: {
  index: string; kicker: string; title: string; action?: { label: string; href: string };
}) {
  const normalizedTitle = title.replace(/\\n|\n/g, "");

  return (
    <div className="section-head">
      <div className="section-label"><span>{index}</span><p>{kicker}</p></div>
      <h2>{normalizedTitle}</h2>
      {action && <Link href={action.href} className="arrow-link">{action.label} <span>↗</span></Link>}
    </div>
  );
}

export function MediaPlaceholder({
  label,
  tone = "blue",
  imageSrc,
  imageAlt = "",
  imageFit = "cover",
  imagePosition = "center",
  glow = false,
}: {
  label: string;
  tone?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  glow?: boolean;
}) {
  return (
    <div className={`media-placeholder tone-${tone}${imageSrc ? " has-image" : ""}`}>
      {imageSrc ? (
        <>
          <img
            className="media-image"
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            style={{ objectFit: imageFit, objectPosition: imagePosition }}
          />
          {label && <span>{label}</span>}
        </>
      ) : (
        <>{label && <span>{label}</span>}<i /></>
      )}
      {glow ? <BorderGlow className="home-image-glow" glowRadius={76} glowIntensity={1.9} edgeSensitivity={14} coneSpread={38} /> : imageSrc ? <ImageModuleGlow /> : null}
    </div>
  );
}

export function ProjectCard({ href, index, title, subtitle, tags, result, tone, large = false, imageSrc, imageAlt, imagePosition, glow = false }: {
  href: string; index: string; title: string; subtitle: string; tags: string[];
  result: string; tone: string; large?: boolean; imageSrc?: string; imageAlt?: string; imagePosition?: string; glow?: boolean;
}) {
  return (
    <Link href={href} className={`project-card ${large ? "project-card-large" : ""}`}>
      <MediaPlaceholder label="" tone={tone} imageSrc={imageSrc} imageAlt={imageAlt} imagePosition={imagePosition} glow={glow} />
      <div className="card-top"><span>{index}</span><b>↗</b></div>
      <div className="card-info">
        <p>{subtitle}</p><h3>{title}</h3>
        <div className="tag-row">{tags.map(t => <span key={t}>{t}</span>)}</div>
        <strong>{result}</strong><small className="project-code">PROJECT VISUAL / {index}</small>
      </div>
    </Link>
  );
}

type ProjectDirectionKey = "xiaomaibu" | "cg-series" | "live-action" | "huichunyiguan";

const projectDirectionLinks: Array<{ key: ProjectDirectionKey; label: string; href: string }> = [
  { key: "xiaomaibu", label: "二维动画方向", href: "/projects/xiaomaibu" },
  { key: "cg-series", label: "国漫 CG 方向", href: "/projects/cg-series" },
  { key: "live-action", label: "仿真人方向", href: "/projects/live-action" },
  { key: "huichunyiguan", label: "漫剧 IP 到游戏业务的视觉转化", href: "/projects/huichunyiguan" },
];

export function ProjectDirectionNav({ current }: { current: ProjectDirectionKey }) {
  const otherDirections = projectDirectionLinks.filter((item) => item.key !== current);

  return (
    <section className="project-direction-footer shell" aria-label="项目方向导航">
      <details className="direction-switcher">
        <summary>切换项目方向 <span aria-hidden="true">＋</span></summary>
        <div className="direction-switcher-menu">
          {otherDirections.map((item) => (
            <Link href={item.href} key={item.key}><span>{item.label}</span></Link>
          ))}
        </div>
      </details>
      <Link className="project-home-button" href="/projects">返回项目首页</Link>
    </section>
  );
}

export function PageHero({ kicker, title, intro, index }: {
  kicker: string; title: string; intro: string; index: string;
}) {
  const normalizedTitle = title.replace(/\\n|\n/g, "");

  return (
    <section className="page-hero shell">
      <div className="page-hero-index">{index} / PORTFOLIO</div>
      <p className="eyebrow">{kicker}</p>
      <h1>{normalizedTitle}</h1>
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
        <h2>保持联系，期待下一次合作</h2>
        <a className="contact-mail" href="mailto:291165298@qq.com">291165298@qq.com <span>↗</span></a>
        <div className="contact-bottom">
          <div><span>WECHAT / PHONE</span><strong>Epilo_</strong></div>
          <div><span>ROLE</span><strong>AI 美术负责人 · AIGC 视觉负责人</strong></div>
          <div><span>© 2026</span><strong>HU YIDAN PORTFOLIO</strong></div>
        </div>
      </div>
    </footer>
  );
}
