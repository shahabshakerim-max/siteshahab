"use client";
import {useState} from "react";
export default function BrandLogo({src,name}:{src:string;name:string}){const[failed,setFailed]=useState(false);return <img src={failed?"/brand-fallback.svg":src} alt={name+" logo"} loading="lazy" onError={()=>setFailed(true)}/>}