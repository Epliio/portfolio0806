"use client";
import { useState } from "react";
import { ContactFooter, GlobalNav, ImageModuleGlow } from "../ui";
import { SpecularTag } from "../SpecularButton";

const libraries = [
  {
    no: "01",
    label: "历史项目资产库",
    desc: "从0到1搭建杭州部门本地美术资产库，建立角色/场景资产打标、分类、归档与复用规则，持续积累同世界观可跨项目调用的美术资源，减少重复制作成本。",
    tags: ["角色与场景", "资产打标", "分类归档", "跨项目复用"],
    src: "/art-direction/libraries/history.png",
  },
  {
    no: "02",
    label: "项目优秀资产库",
    desc: "在历史项目库的基础上建立优秀美术资产集，并完善优秀资产的索引、筛选、分类及维护机制，沉淀具有代表性的优质设计案例，为各制作组提供视觉参考与质量对标依据。",
    tags: ["资产索引", "案例筛选", "视觉参考", "质量对标"],
    src: "/art-direction/libraries/selected.png",
  },
];
const directions=[["01","视觉定位","基于题材、受众、平台与商业目标，明确整体风格边界、视觉关键词与核心审美方向。"],["02","核心样板","通过角色、场景与关键镜头建立视觉基准，统一色彩、光影、材质、构图与情绪表达。"],["03","生成规范","将人物特征、镜头语言与一致性要求转化为可复用的生成模板和制作标准。"],["04","交付适配","根据项目需求完成尺寸、构图、格式、延展与后续动效适配，使成果能够直接进入生产。"]];
const directionImages=["/art-direction/visual-positioning.webp","/art-direction/core-sample.webp","/art-direction/standard-angles.webp","/art-direction/delivery-wardrobe.webp"];
const quality=[["01","角色与叙事","检查人物身份、面相、年龄感是否符合角色气质、角色关系和剧情，以及角色外貌是否符合当地审美。"],["02","视觉一致性","检查五官、发型、服饰、材质、色彩与光影是否保持统一。"],["03","AI 问题修正","重点检查手部、肢体结构、服饰穿插、纹理异常、空间关系与镜头逻辑。"],["04","生产适配","检查构图、画幅、清晰度、延展空间与后续排版、动效需求。"]];
const qualityMedia=[{label:"角色五官",src:"/art-direction/quality/facial-features.webp"},{label:"发型服饰",src:"/art-direction/quality/hair-costume.webp"},{label:"手部结构",src:"/art-direction/quality/hands.webp"},{label:"材质细节",src:"/art-direction/quality/material-detail.webp"}];
const generationMedia=["/art-direction/character-views.webp","/art-direction/scene-day-night.webp","/art-direction/generation/props.webp"];
const generation=[{no:"01",title:"角色生成",desc:"围绕人物所处世界观、身份、五官特征、发型服饰与气质设定，建立可持续迭代的角色约束。",tags:["具有辨识度","角色一致性","符合当地审美","真实感"],tone:"role"},{no:"02",title:"场景生成",desc:"依据项目的世界观、叙事情绪与镜头需求，控制空间体量、光影氛围、色彩关系与前中后景层次，保证场景的叙事性。",tags:["空间氛围","世界观匹配","镜头延展","角色场景匹配"],tone:"scene"},{no:"03",title:"道具与视觉细节",desc:"根据角色身份与世界观设计服饰配件、武器、纹样和环境细节，使局部元素与整体美术语言保持统一。",tags:["结构完整","材质控制","大小一致性","局部深化"],tone:"prop"}];
function Intro({no,title,copy}:{no:string,title:string,copy:string}){return <header className="ad-intro reveal"><span>{no}</span><h2>{title}</h2><p>{copy}</p></header>}
function Slot({label,cls="",src,caption=false}:{label:string,cls?:string,src?:string,caption?:boolean}){return <div className={"ad-slot "+cls} role="img" aria-label={label+"图片展示位"}>{src?<><img src={src} alt={label} loading="lazy" decoding="async"/><ImageModuleGlow/>{caption&&<><em className="ad-media-shade"/><span className="ad-media-caption">{label}</span></>}</>:<><span>{label}</span><b>IMAGE / VISUAL</b></>}</div>}
export default function ArtDirectionPage(){
const [preview,setPreview]=useState<{label:string;src:string}|null>(null);
return <main className="art-page"><video className="ad-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src="/media/art-direction-bg.mp4" type="video/mp4"/></video><div className="ad-shade"/><GlobalNav/>
<section className="ad-hero shell"><div className="ad-hero-text reveal"><p className="ad-kicker">ART DIRECTION SYSTEM</p><h1>AI 美术方向与生产体系</h1><p>从视觉定位、核心样板到生成规范与交付校准，建立可复用、可协作、可落地的美术生产方法。</p></div><div className="ad-scroll">SCROLL TO EXPLORE <i/></div></section>
<div className="ad-content"><section className="ad-section shell"><Intro no="01" title="视觉方向与生产方法" copy="从角色叙事、视觉统一、AI异常到生产适配，对生成结果进行系统化检查与修正。"/><div className="ad-directions">{directions.map((x,i)=><article className="ad-card reveal" style={{transitionDelay:(i*90)+"ms"}} key={x[0]}><div className="ad-card-title"><span>{x[0]}</span><h3>{x[1]}</h3></div><p>{x[2]}</p><Slot label={x[1]} cls={"tone-"+(i+1)} src={directionImages[i]}/></article>)}</div></section>
<section className="ad-section shell"><Intro no="02" title="质量控制与一致性校准" copy="从角色叙事、视觉统一、AI异常到生产适配，对生成结果进行系统化检查与修正。"/><div className="ad-quality reveal"><Slot label="核心角色" cls="ad-character ad-caption-media" src="/art-direction/quality/core-character.webp" caption/><div className="ad-details">{qualityMedia.map(x=><button type="button" className="ad-detail-open" onClick={()=>setPreview(x)} aria-label={`查看${x.label}原图`} key={x.label}><Slot label={x.label} cls="ad-caption-media" src={x.src} caption/></button>)}</div><div className="ad-quality-list">{quality.map((x,i)=><article className="ad-qcard reveal" style={{transitionDelay:(i*80)+"ms"}} key={x[0]}><span>{x[0]}</span><div><h3>{x[1]}</h3><p>{x[2]}</p></div></article>)}</div></div></section>
<section className="ad-section shell"><Intro no="03" title="生成系统与成果验证" copy="通过由剧本到人设、场景、道具全链路的稳定产出来验证生成能力。"/><div className="ad-generations">{generation.map((x,i)=><article className={"ad-gen ad-gen-"+x.tone+" reveal"} style={{transitionDelay:(i*90)+"ms"}} key={x.no}><div className="ad-gen-copy"><span>{x.no}</span><h3>{x.title}</h3><p>{x.desc}</p><div className="ad-tags">{x.tags.map(t=><SpecularTag key={t}>{t}</SpecularTag>)}</div></div><Slot label={x.title} cls="ad-caption-media" src={generationMedia[i]} caption/></article>)}</div></section>
<section className="ad-section shell ad-library-section" id="04">
  <Intro no="04" title="体系建设与生产提效" copy="统一美术制作与审核标准，让各制作组共享经过项目验证的资产和方法。"/>
  <div className="ad-libraries">
    {libraries.map(library => (
      <article className="ad-gen reveal" key={library.no}>
        <div className="ad-gen-copy">
          <span>{library.no}</span>
          <h3>{library.label}</h3>
          <p>{library.desc}</p>
          <div className="ad-tags">
            {library.tags.map(tag => <SpecularTag key={tag}>{tag}</SpecularTag>)}
          </div>
        </div>
        <button type="button" className="ad-detail-open" onClick={() => setPreview(library)}
          aria-label={`放大查看${library.label}`}>
          <img src={library.src} alt={library.label} decoding="async" />
        </button>
      </article>
    ))}
  </div>
</section></div>{preview&&<div className="ad-lightbox" role="dialog" aria-modal="true" aria-label={`${preview.label}原图预览`}><img src={preview.src} alt={preview.label} decoding="async"/><button type="button" onClick={()=>setPreview(null)} aria-label="关闭原图预览">关闭</button></div>}<ContactFooter /></main>}
