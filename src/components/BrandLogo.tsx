"use client";
import {useState} from "react";
import Image from "next/image";
export default function BrandLogo({src,name}:{src:string;name:string}){const[failed,setFailed]=useState(false);return <Image src={failed?"/brand-fallback.svg":src} alt={name+" logo"} width={180} height={90} sizes="180px" unoptimized onError={()=>setFailed(true)}/>}