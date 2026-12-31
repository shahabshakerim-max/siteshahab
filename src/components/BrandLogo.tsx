"use client";
import { useState } from "react";
import Image from "next/image";
export default function BrandLogo({src,name,width=180,height=90}:{src:string;name:string;width?:number;height?:number}){
 const [failed,setFailed]=useState(false);
 const initials=name.trim().split(/\s+/).slice(0,2).map(part=>part[0]).join("").toLocaleUpperCase();
 if(failed)return <span role="img" aria-label={name+" brand mark"} className="brand-logo-fallback" style={{width,height,display:"inline-flex",alignItems:"center",justifyContent:"center",borderRadius:12,background:"#eef1f4",color:"#253449",fontWeight:750,fontSize:Math.max(16,Math.min(width,height)*0.34),letterSpacing:"-0.04em",lineHeight:1}}>{initials}</span>;
 return <Image src={src} alt={name+" logo"} width={width} height={height} sizes={width+"px"} unoptimized onError={()=>setFailed(true)}/>;
}