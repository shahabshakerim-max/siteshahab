"use client";
import Link from "next/link";
import {useEffect,useState,type FormEvent,type ReactNode} from "react";

type Comment = {id:string;parent_id:string|null;author_name:string;body:string;created_at:string};
export default function ArticleComments({path}:{path:string}) {
  const [comments,setComments]=useState<Comment[]>([]);
  const [authenticated,setAuthenticated]=useState(false);
  const [displayName,setDisplayName]=useState("");
  const [comment,setComment]=useState("");
  const [replyTo,setReplyTo]=useState<Comment|null>(null);
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  const [website,setWebsite]=useState("");

  useEffect(()=>{
    async function load(){
      try{
        const response=await fetch("/api/comments?path="+encodeURIComponent(path),{cache:"no-store"});
        if(!response.ok)return;
        const data=await response.json();
        if(Array.isArray(data.comments))setComments(data.comments);
        setAuthenticated(Boolean(data.authenticated));
        setDisplayName(typeof data.displayName==="string"?data.displayName:"کاربر فرداچی");
      }catch{/* The article remains usable if comments are temporarily unavailable. */}
    }
    void load();
  },[path]);

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    setBusy(true);setMessage("");
    try{
      const response=await fetch("/api/comments",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({path,comment,parentId:replyTo?.id??null,website})
      });
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"ثبت دیدگاه انجام نشد.");
      setMessage(data.message||"دیدگاه شما پس از بررسی منتشر می‌شود.");
      setComment("");setReplyTo(null);
    }catch(error){setMessage(error instanceof Error?error.message:"خطا در ارسال دیدگاه.");}
    finally{setBusy(false);}
  }

  function renderComment(item:Comment,depth=0):ReactNode{
    const children=comments.filter(child=>child.parent_id===item.id);
    return <article className={depth?"comment-reply":"comment-thread"} key={item.id}>
      <div className="comment-author-line"><b>{item.author_name}</b><time dateTime={item.created_at}>{new Date(item.created_at).toLocaleDateString("fa-IR")}</time></div>
      <p>{item.body}</p>
      {authenticated&&<button type="button" className="comment-reply-button" onClick={()=>{setReplyTo(item);setMessage("");const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.getElementById("comment-editor")?.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"center"});}}>پاسخ به این دیدگاه</button>}
      {children.length>0&&<div className="comment-replies">{children.map(child=>renderComment(child,depth+1))}</div>}
    </article>;
  }

  const roots=comments.filter(item=>!item.parent_id||!comments.some(parent=>parent.id===item.parent_id));
  const loginHref="/login?next="+encodeURIComponent(path);

  return <section className="article-comments" aria-labelledby="comments-title" dir="rtl">
    <div className="comments-heading"><span className="eyebrow">گفت‌وگو و تجربه</span><h2 id="comments-title">دیدگاه‌ها و پرسش‌های خوانندگان</h2><p>درباره محتوای این مطلب گفت‌وگو کنید، تجربه‌تان را بنویسید و به نظر دیگران پاسخ دهید. دیدگاه‌ها پیش از انتشار بررسی می‌شوند.</p></div>
    <div className="comments-list">
      {roots.length?roots.map(item=>renderComment(item)):<p className="comments-empty">هنوز دیدگاه تأییدشده‌ای برای این مطلب منتشر نشده است.</p>}
    </div>
    {authenticated?<form id="comment-editor" onSubmit={submit} className="comments-form">
      <div className="comment-signed-in">واردشده با حساب <b>{displayName}</b></div>
      {replyTo&&<div className="comment-reply-context">در پاسخ به <b>{replyTo.author_name}</b><button type="button" onClick={()=>setReplyTo(null)}>لغو پاسخ</button></div>}
      <label className="comments-honeypot" aria-hidden="true">وب‌سایت<input type="text" name="website" value={website} onChange={e=>setWebsite(e.target.value)} tabIndex={-1} autoComplete="off"/></label>
      <label htmlFor="comment-body">{replyTo?"متن پاسخ":"دیدگاه شما"}</label>
      <textarea id="comment-body" value={comment} onChange={e=>setComment(e.target.value)} minLength={10} maxLength={2000} required rows={4} placeholder="نظر یا تجربه مرتبط خود را بنویسید…"/>
      <button type="submit" disabled={busy}>{busy?"در حال ثبت…":replyTo?"ارسال پاسخ برای بررسی":"ارسال دیدگاه برای بررسی"}</button>
      {message&&<p role="status">{message}</p>}
    </form>:<div className="comments-login"><p>برای ثبت دیدگاه یا پاسخ‌دادن، ابتدا با حساب کاربری خود وارد شوید.</p><Link className="button button-dark" href={loginHref}>ورود یا ساخت حساب کاربری</Link></div>}
  </section>;
}
