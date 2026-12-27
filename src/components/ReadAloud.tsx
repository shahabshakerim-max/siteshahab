"use client";
import {useEffect,useRef,useState} from "react";
import {Pause,Play,Square,Volume2,AlertCircle} from "lucide-react";

type Props={targetId:string;label?:string};
export default function ReadAloud({targetId,label="خواندن متن"}:Props){
  const [state,setState]=useState<"idle"|"playing"|"paused"|"unsupported">("idle");
  const [message,setMessage]=useState("");
  const utterance=useRef<SpeechSynthesisUtterance|null>(null);
  useEffect(()=>()=>{if(typeof window!=="undefined"&&"speechSynthesis" in window)window.speechSynthesis.cancel()},[]);
  function start(){
    if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){setState("unsupported");setMessage("مرورگر یا دستگاه شما قابلیت خواندن متن را پشتیبانی نمی‌کند.");return}
    if(state==="paused"){window.speechSynthesis.resume();setState("playing");return}
    const root=document.getElementById(targetId);
    const clone=root?.cloneNode(true) as HTMLElement|null;
    clone?.querySelectorAll("[data-speech-ignore],script,style").forEach(el=>el.remove());
    const text=clone?.innerText?.replace(/\s+/g," ").trim();
    if(!text){setMessage("متنی برای خواندن پیدا نشد.");return}
    window.speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    u.lang="fa-IR";u.rate=0.92;u.pitch=1;u.volume=1;
    const voices=window.speechSynthesis.getVoices();
    const fa=voices.find(v=>v.lang.toLowerCase().startsWith("fa"));
    if(fa)u.voice=fa;
    u.onstart=()=>{setState("playing");setMessage(fa?"":"اگر صدای فارسی روی دستگاه نصب باشد، مرورگر از آن استفاده می‌کند؛ در غیر این صورت ممکن است تلفظ دقیق نباشد.")};
    u.onend=()=>{setState("idle");utterance.current=null};
    u.onerror=()=>{setState("idle");setMessage("پخش صوت در این مرورگر متوقف شد. وجود صدای فارسی در تنظیمات دستگاه را بررسی کنید.")};
    utterance.current=u;window.speechSynthesis.speak(u);
  }
  function pause(){if(state==="playing"){window.speechSynthesis.pause();setState("paused")}else if(state==="paused"){window.speechSynthesis.resume();setState("playing")}}
  function stop(){if("speechSynthesis" in window)window.speechSynthesis.cancel();utterance.current=null;setState("idle")}
  return <div className="read-aloud" data-speech-ignore><div className="read-aloud-copy"><Volume2 size={20}/><span><b>{label}</b><small>صدای فارسی دستگاه · بدون نیاز به فایل صوتی</small></span></div><div className="read-aloud-actions"><button type="button" onClick={start} aria-label={state==="paused"?"ادامه خواندن":"شروع خواندن"}>{state==="paused"?<Play size={16}/>:<Play size={16}/>}<span>{state==="playing"?"از ابتدا":state==="paused"?"ادامه":"پخش"}</span></button>{(state==="playing"||state==="paused")&&<button type="button" onClick={pause} aria-label={state==="playing"?"مکث":"ادامه"}>{state==="playing"?<Pause size={16}/>:<Play size={16}/>}<span>{state==="playing"?"مکث":"ادامه"}</span></button>}<button type="button" onClick={stop} aria-label="توقف خواندن"><Square size={14}/><span>توقف</span></button></div>{message&&<small className="read-aloud-message"><AlertCircle size={13}/>{message}</small>}</div>
}
