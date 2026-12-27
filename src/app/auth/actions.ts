"use server";import {redirect} from "next/navigation";import {createClient} from "@/lib/supabase/server";
export async function signIn(formData:FormData){const email=String(formData.get("email")??"").trim();const password=String(formData.get("password")??"");if(!email||!password)redirect("/login?error=missing");let supabase;try{supabase=await createClient();}catch{redirect("/login?error=setup");}const {error}=await supabase.auth.signInWithPassword({email,password});if(error)redirect("/login?error=credentials");redirect("/dashboard");}
export async function signUp(formData:FormData){const email=String(formData.get("email")??"").trim();const password=String(formData.get("password")??"");const firstName=String(formData.get("first_name")??"").trim().slice(0,60);const lastName=String(formData.get("last_name")??"").trim().slice(0,60);const interests=formData.getAll("interests").map(String).slice(0,12);if(!email||password.length<8||!firstName||!lastName)redirect("/login?error=invalid");let supabase;try{supabase=await createClient();}catch{redirect("/login?error=setup");}const {data,error}=await supabase.auth.signUp({email,password,options:{data:{first_name:firstName,last_name:lastName,interests},emailRedirectTo:`${process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000"}/auth/callback`}});if(error)redirect("/login?error=signup");if(data.session)redirect("/dashboard");redirect("/login?message=confirm");}
export async function signInGoogle(){let supabase;try{supabase=await createClient();}catch{redirect("/login?error=setup");}const {data,error}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:`${process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000"}/auth/callback`}});if(error||!data.url)redirect("/login?error=oauth");redirect(data.url);}
export async function requestPhoneOtp(formData:FormData){const phone=String(formData.get("phone")??"").trim();if(!/^\+[1-9]\d{7,14}$/.test(phone))redirect("/login?error=phone");let supabase;try{supabase=await createClient();}catch{redirect("/login?error=setup");}const {error}=await supabase.auth.signInWithOtp({phone,options:{shouldCreateUser:true}});if(error)redirect("/login?error=otp");redirect(`/login?phone=${encodeURIComponent(phone)}&message=otp`);}
export async function verifyPhoneOtp(formData:FormData){const phone=String(formData.get("phone")??"").trim();const token=String(formData.get("token")??"").trim();if(!phone||!token)redirect("/login?error=otp");let supabase;try{supabase=await createClient();}catch{redirect("/login?error=setup");}const {error}=await supabase.auth.verifyOtp({phone,token,type:"sms"});if(error)redirect(`/login?phone=${encodeURIComponent(phone)}&error=otp`);redirect("/dashboard");}
export async function enrollInCourse(formData:FormData){const slug=String(formData.get("slug")??"");let supabase;try{supabase=await createClient();}catch{redirect("/login?error=setup");}const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login");const {data:course}=await supabase.from("courses").select("id").eq("slug",slug).eq("published",true).maybeSingle();if(!course)redirect("/courses");const {error}=await supabase.from("enrollments").upsert({user_id:user.id,course_id:course.id},{onConflict:"user_id,course_id"});if(error)redirect(`/courses/${slug}?error=enroll`);redirect("/dashboard?enrolled=1");}
export async function signOut(){const supabase=await createClient();await supabase.auth.signOut();redirect("/");}
export async function updateProfile(formData:FormData){let supabase;try{supabase=await createClient();}catch{redirect("/login?error=setup");}const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/login");const firstName=String(formData.get("first_name")??"").trim().slice(0,60);const lastName=String(formData.get("last_name")??"").trim().slice(0,60);const interests=formData.getAll("interests").map(String).slice(0,12);if(!firstName||!lastName)redirect("/dashboard?error=profile");const {error}=await supabase.auth.updateUser({data:{first_name:firstName,last_name:lastName,interests}});if(error)redirect("/dashboard?error=profile");redirect("/dashboard?updated=1");}

export async function markLessonComplete(formData:FormData){
 const slug=String(formData.get("slug")??"");
 const lessonId=String(formData.get("lesson_id")??"");
 if(!lessonId||!slug)redirect("/courses");
 let supabase;
 try{supabase=await createClient();}catch{redirect("/login?error=setup");}
 const {data:{user}}=await supabase.auth.getUser();
 if(!user)redirect("/login");
 const {data:lesson}=await supabase.from("lessons").select("id,course_id").eq("id",lessonId).eq("published",true).maybeSingle();
 if(!lesson)redirect("/courses/"+slug+"?error=lesson");
 const {error:enrollmentError}=await supabase.from("enrollments").insert({user_id:user.id,course_id:lesson.course_id});
 if(enrollmentError&&enrollmentError.code!=="23505")redirect("/courses/"+slug+"?error=enroll");
 const {error}=await supabase.from("lesson_progress").insert({user_id:user.id,lesson_id:lessonId});
 if(error&&error.code!=="23505")redirect("/courses/"+slug+"?error=progress");
 redirect("/courses/"+slug+"?progress=1");
}
