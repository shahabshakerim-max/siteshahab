"use client";
import {useEffect,useState} from "react";
import {MessageCircle,X,ArrowUpLeft,Sparkles,Minus} from "lucide-react";
import AssistantChat from "@/components/AssistantChat";
export default function ChatPopup(){
 const [open,setOpen]=useState(false);const [dismissed,setDismissed]=useState(false);
 useEffect(()=>{const seen=sessionStorage.getItem("fardachi-chat-seen");if(!seen){const t=window.setTimeout(()=>setOpen(true),1800);return()=>window.clearTimeout(t)}},[]);
 function close(){setOpen(false);setDismissed(true);sessionStorage.setItem("fardachi-chat-seen","1")}
 return <div className="chat-launcher" dir="rtl">
  {open&&<section className="chat-popup" aria-label="دستیار هوشمند فرداچی">
   <header className="chat-popup-head"><div className="chat-avatar"><Sparkles size={18}/></div><div><b>دستیار فرداچی</b><small>همراه هوشمند هتلداری و گردشگری</small></div><button aria-label="بستن گفتگو" onClick={close}><X size={18}/></button></header>
   <div className="chat-welcome"><b>سلام! چطور می‌تونم کمکتون کنم؟</b><p>دنبال یک راهکار برای هتل هستید، مقاله علمی می‌خواهید یا می‌خواهید یک پروژه هوش مصنوعی را اجرا کنید؟</p><div className="chat-quick-links"><a href="/industry">کاربردهای صنعت <ArrowUpLeft size={13}/></a><a href="/knowledge">مقاله‌ها و پژوهش‌ها <ArrowUpLeft size={13}/></a></div></div>
   <AssistantChat/>
  </section>}
  <button className="chat-launch-button" onClick={()=>{setOpen(v=>!v);setDismissed(false);sessionStorage.setItem("fardachi-chat-seen","1")}} aria-label={open?"بستن دستیار":"گفتگو با دستیار فرداچی"}>{open?<Minus size={22}/>:<><MessageCircle size={23}/><span>چطور می‌تونم کمکتون کنم؟</span></>}</button>
 </div>
}
