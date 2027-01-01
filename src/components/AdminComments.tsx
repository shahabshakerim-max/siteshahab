"use client";
import {useState} from "react";

type PendingComment={id:string;content_path:string;author_name:string;body:string;parent_id:string|null;user_id:string;created_at:string};

export default function AdminComments(){
  const [token,setToken]=useState("");
  const [items,setItems]=useState<PendingComment[]>([]);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [notice,setNotice]=useState("");
  const [loaded,setLoaded]=useState(false);

  async function load(){
    setBusy(true);setError("");setNotice("");
    try{
      const response=await fetch("/api/comments?pending=1",{headers:{Authorization:"Bearer "+token},cache:"no-store"});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"دریافت دیدگاه‌ها ناموفق بود.");
      setItems(Array.isArray(data.comments)?data.comments:[]);setLoaded(true);
    }catch(e){setError(e instanceof Error?e.message:"خطای ارتباط با سرور.");}
    finally{setBusy(false);}
  }

  async function moderate(id:string,status:"approved"|"rejected"){
    setBusy(true);setError("");setNotice("");
    try{
      const response=await fetch("/api/comments?pending=1",{method:"PATCH",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({id,status})});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error||"تغییر وضعیت دیدگاه انجام نشد.");
      setItems(current=>current.filter(item=>item.id!==id));
      setNotice(status==="approved"?"دیدگاه منتشر شد.":"دیدگاه رد شد و از صف بررسی خارج شد.");
    }catch(e){setError(e instanceof Error?e.message:"خطا در ثبت تصمیم.");}
    finally{setBusy(false);}
  }

  return <section className="admin-inbox admin-comments">
    <div className="admin-auth">
      <label htmlFor="admin-comment-token">کلید محرمانه مدیریت دیدگاه‌ها<input id="admin-comment-token" type="password" value={token} onChange={e=>setToken(e.target.value)} autoComplete="off" dir="ltr"/></label>
      <button className="button button-dark" type="button" onClick={load} disabled={!token||busy}>{busy?"در حال دریافت…":"بارگذاری دیدگاه‌های در انتظار"}</button>
    </div>
    {error&&<p className="form-message" role="alert">{error}</p>}
    {notice&&<p className="admin-notice" role="status">{notice}</p>}
    {loaded&&items.length===0&&<div className="empty-state"><h2>صف بررسی خالی است</h2><p>در حال حاضر دیدگاه تأییدنشده‌ای برای بررسی وجود ندارد.</p></div>}
    {items.map(item=><article className="admin-ticket admin-comment-ticket" key={item.id}>
      <div className="admin-ticket-meta"><b>{item.author_name}</b><span>{new Date(item.created_at).toLocaleString("fa-IR")}</span><a href={item.content_path} target="_blank" rel="noreferrer">مشاهده مطلب</a></div>
      <p className="admin-comment-path" dir="ltr">{item.content_path}</p>
      <p className="admin-question">{item.body}</p>
      {item.parent_id&&<small>این دیدگاه پاسخ به دیدگاه دیگری است.</small>}
      <div className="admin-comment-actions">
        <button type="button" className="button button-dark" onClick={()=>moderate(item.id,"approved")} disabled={busy}>تأیید و انتشار</button>
        <button type="button" className="button admin-reject-button" onClick={()=>moderate(item.id,"rejected")} disabled={busy}>رد دیدگاه</button>
      </div>
    </article>)}
  </section>;
}
