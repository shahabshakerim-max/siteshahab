import type {Metadata} from "next";
import AdminComments from "@/components/AdminComments";

export const dynamic="force-dynamic";
export const metadata:Metadata={title:"مدیریت دیدگاه‌ها | فرداچی",robots:{index:false,follow:false,noarchive:true}};

export default function AdminCommentsPage(){
  return <section className="container section page-section">
    <div className="page-intro">
      <span className="eyebrow">مدیریت محتوا و جامعه</span>
      <h1>بررسی و انتشار <span>دیدگاه‌ها</span></h1>
      <p>دیدگاه‌ها پیش از نمایش عمومی در این بخش بررسی می‌شوند. متن و نام نویسنده را بخوانید، صفحه مرتبط را باز کنید و سپس انتشار یا رد را انتخاب کنید.</p>
    </div>
    <AdminComments/>
  </section>;
}
