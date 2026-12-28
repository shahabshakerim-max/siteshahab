"use client";
import {useEffect,useState,type FormEvent} from "react";

type Comment = { id: string; author_name: string; body: string; created_at: string };
export default function ArticleComments({path}:{path:string}) {
  const [comments,setComments]=useState<Comment[]>([]);
  const [name,setName]=useState("");
  const [comment,setComment]=useState("");
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);

  useEffect(()=>{
    const controller=new AbortController();
    async function load(){
      try{
        const response=await fetch("/api/comments?path="+encodeURIComponent(path),{cache:"no-store",signal:controller.signal});
        if(!response.ok)return;
        const data=await response.json();
        if(Array.isArray(data.comments))setComments(data.comments);
      }catch(error){
        if(error instanceof Error&&error.name==="AbortError")return;
        // Comments are optional; the article remains usable if the service is unavailable.
      }
    }
    void load();
    return ()=>controller.abort();
  },[path]);

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    setBusy(true);setMessage("");
    try{
      const response=await fetch("/api/comments",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({path,name,comment})
      });
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"ثبت دیدگاه انجام نشد.");
      setMessage(data.message||"دیدگاه ثبت شد و پس از بررسی نمایش داده می‌شود.");
      setName("");setComment("");
    }catch(error){
      setMessage(error instanceof Error?error.message:"خطا در ارسال دیدگاه.");
    }finally{
      setBusy(false);
    }
  }

  return <section className="article-comments" aria-labelledby="comments-title" dir="rtl">
    <div><span className="eyebrow">گفت‌وگو و تجربه</span><h2 id="comments-title">نظر و تجربه‌ات رو بنویس</h2><p>سؤال یا تجربه مرتبط با این موضوع رو با بقیه به اشتراک بذار. دیدگاه‌ها قبل از نمایش بررسی می‌شن.</p></div>
    <div className="comments-list">
      {comments.length?comments.map(item=><article key={item.id}><b>{item.author_name}</b><time dateTime={item.created_at}>{new Date(item.created_at).toLocaleDateString("fa-IR")}</time><p>{item.body}</p></article>):<p className="comments-empty">هنوز دیدگاهی منتشر نشده؛ اولین نفر باش.</p>}
    </div>
    <form onSubmit={submit} className="comments-form">
      <label>نام نمایشی<input value={name} onChange={e=>setName(e.target.value)} minLength={2} maxLength={80} required placeholder="اسمت رو بنویس"/></label>
      <label>دیدگاه<textarea value={comment} onChange={e=>setComment(e.target.value)} minLength={10} maxLength={2000} required rows={4} placeholder="نظرت یا تجربه‌ات درباره این موضوع چیه؟"/></label>
      <input className="comments-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
      <button type="submit" disabled={busy}>{busy?"در حال ثبت...":"ارسال برای بررسی"}</button>
      {message&&<p role="status">{message}</p>}
    </form>
  </section>;
}
