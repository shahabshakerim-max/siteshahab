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
export async function signOut(){
  const supabase=await createClient();
  await supabase.auth.signOut();
  redirect("/");
}