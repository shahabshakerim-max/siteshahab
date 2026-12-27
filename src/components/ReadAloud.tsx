"use client";
import {useEffect,useRef,useState} from "react";
import {Pause,Play,Square,Volume2,AlertCircle} from "lucide-react";
type Props={targetId:string;label?:string;lang?:"fa-IR"|"en-US"};
export default function ReadAloud({targetId,label,lang="fa-IR"}:Props){
  const [state,setState]=useState<"idle"|"playing"|"paused"|"unsupported">("idle");
  const [message,setMessage]=useState("");
  const utterance=useRef<SpeechSynthesisUtterance|null>(null);
  const fa=lang==="fa-IR";
  useEffect(()=>()=>{if(typeof window!=="undefined"&&"speechSynthesis" in window)window.speechSynthesis.cancel()},[]);
  function start(){
    if(typeof window==="undefined"||!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){setState("unsupported");setMessage(fa?"مرورگر یا دستگاه شما قابلیت خواندن متن را پشتیبانی نمی‌کند.":"This browser or device does not support text-to-speech.");return}
    if(state==="paused"){window.speechSynthesis.resume();setState("playing");return}
    const root=document.getElementById(targetId);
    const clone=root?.cloneNode(true) as HTMLElement|null;
    clone?.querySelectorAll("[data-speech-ignore],script,style,button,nav,form").forEach(el=>el.remove());
    const text=clone?.innerText?.replace(/\s+/g," ").trim();
    if(!text){setMessage(fa?"متنی برای خواندن پیدا نشد.":"No readable text was found.");return}
    window.speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    u.lang=lang;u.rate=fa?0.92:0.98;u.pitch=1;u.volume=1;
    const voices=window.speechSynthesis.getVoices();
    const voice=voices.find(v=>v.lang.toLowerCase()===lang.toLowerCase())||voices.find(v=>v.lang.toLowerCase().startsWith(lang.slice(0,2).toLowerCase()));
    if(voice)u.voice=voice;
    u.onstart=()=>{setState("playing");setMessage(voice?"":(fa?"اگر صدای فارسی روی دستگاه نصب باشد، مرورگر از آن استفاده می‌کند؛ در غیر این صورت ممکن است تلفظ دقیق نباشد.":"The browser will use an available English voice on your device."))};
    u.onend=()=>{setState("idle");utterance.current=null};
    u.onerror=()=>{setState("idle");setMessage(fa?"پخش صوت متوقف شد. وجود صدای فارسی در تنظیمات دستگاه را بررسی کنید.":"Speech playback stopped. Check the available voices on your device.")};
    utterance.current=u;window.speechSynthesis.speak(u);
  }
  function pause(){if(state==="playing"){window.speechSynthesis.pause();setState("paused")}else if(state==="paused"){window.speechSynthesis.resume();setState("playing")}}
  function stop(){if(typeof window!=="undefined"&&"speechSynthesis" in window)window.speechSynthesis.cancel();utterance.current=null;setState("idle")}
  return <div className="read-aloud" data-speech-ignore><div className="read-aloud-copy"><Volume2 size={20}/><span><b>{label||(fa?"خواندن متن با صدای فارسی":"Listen to this page")}</b><small>{fa?"صدای فارسی دستگاه · بدون نیاز به فایل صوتی":"Device voice · no audio file required"}</small></span></div><div className="read-aloud-actions"><button type="button" onClick={start} aria-label={fa?"شروع خواندن":"Start reading"}><Play size={16}/><span>{state==="playing"?(fa?"از ابتدا":"Restart"):state==="paused"?(fa?"ادامه":"Resume"):(fa?"پخش":"Play")}</span></button>{(state==="playing"||state==="paused")&&<button type="button" onClick={pause} aria-label={fa?(state==="playing"?"مکث":"ادامه"):(state==="playing"?"Pause":"Resume")}>{state==="playing"?<Pause size={16}/>:<Play size={16}/>}<span>{state==="playing"?(fa?"مکث":"Pause"):(fa?"ادامه":"Resume")}</span></button>}<button type="button" onClick={stop} aria-label={fa?"توقف خواندن":"Stop reading"}><Square size={14}/><span>{fa?"توقف":"Stop"}</span></button></div>{message&&<small className="read-aloud-message"><AlertCircle size={13}/>{message}</small>}{state==="unsupported"&&<small className="read-aloud-message">{message}</small>}</div>
}
