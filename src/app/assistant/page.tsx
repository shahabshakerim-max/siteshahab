import type {Metadata} from "next";
import AssistantChat from "@/components/AssistantChat";
export const metadata:Metadata={
 title:"دستیار هوشمند هتلداری و گردشگری",
 description:"پرسش درباره پژوهش‌ها، اخبار، پروژه‌ها، کاربردها و دوره‌های هوش مصنوعی در هتلداری و گردشگری؛ پاسخ‌های مستند با پیوند منبع و امکان ارجاع به مدیر.",
 alternates:{canonical:"/assistant"}
};
export default function AssistantPage(){return <section className="section container page-section"><div className="page-intro"><span className="eyebrow">Hospitality AI Copilot</span><h1>دستیار <span>هوشمند صنعت سفر.</span></h1><p>پرسش‌ها در محتوای سایت شامل مقاله‌ها، پژوهش‌ها، خبرها، پروژه‌ها، حوزه‌های صنعت و دوره‌های آموزشی جست‌وجو می‌شوند. اگر منبع کافی نباشد، می‌توانید پرسش را برای بررسی به مدیر ارجاع دهید.</p></div><AssistantChat/></section>;}
