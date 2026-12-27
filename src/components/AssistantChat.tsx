"use client";
import {useState,FormEvent} from "react";
type Message={role:"user"|"assistant";content:string};
export default function AssistantChat(){
 const [messages,setMessages]=useState<Message[]>([]);
 const [input,setInput]=useState("");
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 async function send(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const text=input.trim();if(!text||busy)return;
  const next=[...messages,{role:"user" as const,content:text}];setMessages(next);setInput("");setBusy(true);setError("");
  try{
   const response=await fetch("/api/assistant",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:text,history:messages})});
   const data=await response.json();
   if(!response.ok)throw new Error(data.error??"پاسخی دریافت نشد.");
   setMessages([...next,{role:"assistant",content:data.answer}]);
  }catch(err){setError(err instanceof Error?err.message:"خطای ارتباط");}
  finally{setBusy(false);}
 }
 return <div className="assistant-shell"><div className="assistant-messages">{messages.length===0?<div className="assistant-empty"><span>✳</span><h2>چه چیزی می‌خواهی یاد بگیری؟</h2><p>درباره هوش مصنوعی، پرامپت‌نویسی یا مسیر یادگیری‌ات بپرس.</p></div>:messages.map((m,i)=><div className={m.role==="user"?"chat-message user-message":"chat-message ai-message"} key={i}><b>{m.role==="user"?"تو":"دستیار آینده‌نگار"}</b><p>{m.content}</p></div>)}
 {busy&&<div className="chat-message ai-message"><b>دستیار آینده‌نگار</b><p>در حال فکر کردن…</p></div>}</div>
 {error&&<p className="form-message" role="alert">{error}</p>}
 <form className="assistant-form" onSubmit={send}><textarea value={input} onChange={e=>setInput(e.target.value)} placeholder="سؤالت را اینجا بنویس…" maxLength={4000} rows={2}/><button className="button button-dark" disabled={busy||!input.trim()}>ارسال</button></form><small className="auth-note">پاسخ‌ها ممکن است خطا داشته باشند؛ برای تصمیم‌های مهم، منابع معتبر را بررسی کن.</small></div>;
}