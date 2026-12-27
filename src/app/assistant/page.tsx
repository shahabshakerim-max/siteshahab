import type {Metadata} from "next";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import AssistantChat from "@/components/AssistantChat";
export const metadata:Metadata={title:"دستیار هوشمند"};
export default async function AssistantPage(){
 let supabase;try{supabase=await createClient();}catch{redirect("/login?error=setup");}
 const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login");
 return <section className="section container page-section"><div className="page-intro"><span className="eyebrow">همراه یادگیری تو</span><h1>دستیار <span>هوشمند.</span></h1><p>سؤالت را بپرس، مفهوم‌ها را روشن کن و برای تمرین ایده بگیر.</p></div><AssistantChat/></section>;
}