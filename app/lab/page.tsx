import { ContactFooter, GlobalNav, MediaPlaceholder, PageHero } from "../ui";

const studies = [
  {
    index:"01", title:"东方幻想的非传统表达", desc:"低饱和材质、雾气与局部光源如何建立更克制的东方幻想。",
    meta:"COLOR · MATERIAL · ATMOSPHERE", tones:["silver","mono","blue","silver","mono"],
  },
  {
    index:"02", title:"二维角色与电影光影", desc:"在保持角色辨识度的同时，引入真实空间中的光影层次。",
    meta:"CHARACTER · LIGHTING · CONSISTENCY", tones:["mono","silver","blue","mono","silver"],
  },
  {
    index:"03", title:"怪诞叙事中的空间压迫", desc:"通过尺度、遮挡、镜头距离和视觉焦点建立心理压力。",
    meta:"SPACE · STAGING · NARRATIVE", tones:["blue","mono","silver","blue","mono"],
  },
  {
    index:"04", title:"仿真人角色真实感边界", desc:"研究真实、可信与审美控制之间的平衡，并评估批量生产风险。",
    meta:"PHOTOREAL · IDENTITY · PRODUCTION", tones:["silver","blue","mono","silver","blue"],
  },
];

export default function LabPage() {
  return (
    <main>
      <GlobalNav solid />
      <PageHero
        index="03"
        kicker="VISUAL LAB"
        title={"视觉风格与\n叙事探索"}
        intro="围绕人物风格、叙事场景、材质、光影与真实感展开的个人视觉研究。"
      />
      <section className="section shell lab-collections">
        {studies.map((study)=>(
          <article className="lab-collection" key={study.index}>
            <header>
              <span>{study.index}</span>
              <div><p>{study.meta}</p><h2>{study.title}</h2></div>
              <p>{study.desc}</p>
              <button>查看画廊 ↗</button>
            </header>
            <div className="collection-gallery">
              {study.tones.map((tone,i)=>(
                <MediaPlaceholder
                  key={`${study.index}-${i}`}
                  label={`${study.index} / STUDY ${String(i+1).padStart(2,"0")}`}
                  tone={tone}
                />
              ))}
            </div>
            <footer>
              <span>探索维度</span><p>风格 · 材质 · 光线 · 构图 · 真实感 · 一致性</p>
              <span>内容方向</span><p>人物 · 场景 · 镜头 · 氛围 · 系列延展</p>
            </footer>
          </article>
        ))}
      </section>
      <section className="section shell research-note"><span>VISUAL ARCHIVE</span><h2>人物 · 场景 · 风格 · 叙事 · 材质 · 光影</h2></section>
      <ContactFooter />
    </main>
  );
}
