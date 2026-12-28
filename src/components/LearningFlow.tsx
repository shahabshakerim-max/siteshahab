import type {ReactNode} from "react";

type LearningFlowItem={title:string;detail:string};
type LearningFlowProps={title:string;description?:string;items:LearningFlowItem[];footer?:ReactNode};

export default function LearningFlow({title,description,items,footer}:LearningFlowProps){
 return <section className="learning-flow" aria-label={title}>
  <div className="learning-flow-heading"><span className="eyebrow">نقشه تصویری یادگیری و اجرا</span><h2>{title}</h2>{description&&<p>{description}</p>}</div>
  <div className="learning-flow-track">
   {items.map((item,index)=><article className="learning-flow-step" key={item.title}>
    <span className="learning-flow-index">{String(index+1).padStart(2,"0")}</span>
    <div><h3>{item.title}</h3><p>{item.detail}</p></div>
    {index<items.length-1&&<span className="learning-flow-arrow" aria-hidden="true">←</span>}
   </article>)}
  </div>
  {footer&&<div className="learning-flow-footer">{footer}</div>}
 </section>
}
