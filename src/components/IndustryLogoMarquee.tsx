"use client";
import Image from "next/image";
import {useEffect,useRef} from "react";
const brands=[["Marriott","marriott.com","گروه هتل"],["Hilton","hilton.com","گروه هتل"],["Accor","group.accor.com","گروه هتل"],["Hyatt","hyatt.com","گروه هتل"],["IHG Hotels","ihg.com","گروه هتل"],["Radisson","radissonhotels.com","گروه هتل"],["Four Seasons","fourseasons.com","گروه هتل"],["Jumeirah","jumeirah.com","گروه هتل"],["Wyndham","wyndhamhotels.com","گروه هتل"],["آسا سیستم AAC","aacir.com","نرم‌افزار بومی"],["سیکاس مسافر","cycass.com","خدمات سفر"],["Oracle Hospitality","oracle.com","نرم‌افزار"],["Mews","mews.com","نرم‌افزار"],["Cloudbeds","cloudbeds.com","نرم‌افزار"],["SiteMinder","siteminder.com","نرم‌افزار"],["Duetto","duettocloud.com","نرم‌افزار"],["IDeaS","ideas.com","نرم‌افزار"],["OpenTable","opentable.com","پلاگین"],["HubSpot","hubspot.com","پلاگین"],["Notion","notion.so","پلاگین"],["Slack","slack.com","پلاگین"],["Canva","canva.com","پلاگین"],["Make","make.com","پلاگین"],["n8n","n8n.io","پلاگین"],["Firecrawl","firecrawl.dev","پلاگین"]] as const;
export default function IndustryLogoMarquee(){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=ref.current;
    if(!el)return;
    let frame=0,last=0,dragging=false,startX=0,startScroll=0,pausedUntil=0;
    const firstSet=()=>el.querySelector<HTMLElement>(".brand-marquee-set");
    const pause=()=>{pausedUntil=performance.now()+1400};
    const onPointerDown=(event:PointerEvent)=>{
      if(event.pointerType!=="mouse"||event.button!==0)return;
      dragging=true;startX=event.clientX;startScroll=el.scrollLeft;
      pausedUntil=performance.now()+Number.MAX_SAFE_INTEGER;
      el.classList.add("is-dragging");
      el.setPointerCapture?.(event.pointerId);
    };
    const onPointerMove=(event:PointerEvent)=>{
      if(!dragging)return;
      el.scrollLeft=startScroll+(startX-event.clientX);
    };
    const onPointerUp=()=>{
      if(!dragging)return;
      dragging=false;el.classList.remove("is-dragging");
      pausedUntil=performance.now()+900;
    };
    const tick=(now:number)=>{
      if(!last)last=now;
      const dt=Math.min(now-last,40);last=now;
      const setWidth=firstSet()?.getBoundingClientRect().width||0;
      if(!dragging&&now>pausedUntil&&setWidth>0){
        el.scrollLeft+=dt*0.032;
        if(el.scrollLeft>=setWidth)el.scrollLeft=el.scrollLeft%setWidth;
      }
      frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    el.addEventListener("pointerdown",onPointerDown);
    el.addEventListener("pointermove",onPointerMove);
    el.addEventListener("pointerup",onPointerUp);
    el.addEventListener("pointercancel",onPointerUp);
    el.addEventListener("wheel",pause,{passive:true});
    el.addEventListener("touchstart",pause,{passive:true});
    el.addEventListener("keydown",pause);
    return()=>{
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown",onPointerDown);
      el.removeEventListener("pointermove",onPointerMove);
      el.removeEventListener("pointerup",onPointerUp);
      el.removeEventListener("pointercancel",onPointerUp);
      el.removeEventListener("wheel",pause);
      el.removeEventListener("touchstart",pause);
      el.removeEventListener("keydown",pause);
    };
  },[]);
  const set=(copy:number)=><div className="brand-marquee-set" aria-hidden={copy>0}>{brands.map(([name,domain,kind])=><a className="brand-marquee-item" href={"https://"+domain} target="_blank" rel="noreferrer" key={name+"-"+copy} title={name} tabIndex={copy===0?0:-1}><span className="brand-marquee-logo"><Image src={"https://www.google.com/s2/favicons?domain="+domain+"&sz=128"} alt="" width={34} height={34} unoptimized/></span><span>{name}</span><small>{kind}</small></a>)}</div>;
  return <section className="container brand-marquee-section" aria-label="برندهای هتل، نرم‌افزار و ابزارهای معرفی‌شده"><div className="brand-marquee-heading"><span className="eyebrow">اکوسیستم هتلداری و فناوری</span><h2>برندها و ابزارهای قابل بررسی</h2><p>نوار همیشه در حرکت است؛ با ماوس یا انگشت هم می‌توانید آن را به هر طرف بکشید.</p></div><div className="brand-marquee-window" ref={ref} tabIndex={0} role="region" aria-label="نوار پیوسته و قابل پیمایش برندها">{set(0)}{set(1)}{set(2)}{set(3)}</div></section>;
}
