"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export async function signIn(formData:FormData){
  const email=String(formData.get("email")??"").trim();
  const password=String(formData.get("password")??"");
  if(!email||!password)redirect("/login?error=missing");
  let supabase;
  try{supabase=await createClient();}catch{redirect("/login?error=setup");}
  const {error}=await supabase.auth.signInWithPassword({email,password});
  if(error)redirect("/login?error=credentials");
  redirect("/dashboard");
}
export async function signUp(formData:FormData){
  const email=String(formData.get("email")??"").trim();
  const password=String(formData.get("password")??"");
  if(!email||password.length<8)redirect("/login?error=invalid");
  let supabase;
  try{supabase=await createClient();}catch{redirect("/login?error=setup");}
  const {data,error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:`${process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000"}/auth/callback`}});
  if(error)redirect("/login?error=signup");
  if(data.session)redirect("/dashboard");
  redirect("/login?message=confirm");
}
export async function enrollInCourse(formData:FormData){
  const slug=String(formData.get("slug")??"");
  let supabase;try{supabase=await createClient();}catch{redirect("/login?error=setup");}
  const {data:{user}}=await supabase.auth.getUser();
  if(!user)redirect("/login");
  const {data:course}=await supabase.from("courses").select("id").eq("slug",slug).eq("published",true).maybeSingle();
  if(!course)redirect("/courses");
  const {error}=await supabase.from("enrollments").upsert({user_id:user.id,course_id:course.id},{onConflict:"user_id,course_id"});
  if(error)redirect(`/courses/${slug}?error=enroll`);
  redirect("/dashboard?enrolled=1");
}
export async function signOut(){
  const supabase=await createClient();
  await supabase.auth.signOut();
  redirect("/");
}