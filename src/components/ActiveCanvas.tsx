"use client";

import {useEffect,useRef} from "react";

type Particle={x:number;y:number;z:number;phase:number;speed:number};
export default function ActiveCanvas(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;
  const ctx=canvas.getContext("2d",{alpha:true});if(!ctx)return;
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width=0,height=0,raf=0,frame=0,last=0,scroll=0,targetScroll=0;
  const pointer={x:-1000,y:-1000,tx:-1000,ty:-1000};
  const particles:Particle[]=Array.from({length:260},(_,i)=>({x:Math.random(),y:Math.random(),z:Math.random(),phase:Math.random()*Math.PI*2,speed:.15+Math.random()*.55}));
  const resize=()=>{const rect=canvas.getBoundingClientRect();const dpr=Math.min(window.devicePixelRatio||1,1.5);width=rect.width;height=rect.height;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)};
  const move=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();pointer.tx=e.clientX-r.left;pointer.ty=e.clientY-r.top};
  const leave=()=>{pointer.tx=-1000;pointer.ty=-1000};
  const onScroll=()=>{targetScroll=window.scrollY};
  resize();onScroll();
  const ro=new ResizeObserver(resize);ro.observe(canvas);
  window.addEventListener("pointermove",move,{passive:true});window.addEventListener("pointerleave",leave);window.addEventListener("scroll",onScroll,{passive:true});
  const draw=(now:number)=>{
   const dt=Math.min((now-last)/1000||.016,.04);last=now;frame+=dt*(reduce?0:1);scroll+=(targetScroll-scroll)*.04;
   pointer.x+=(pointer.tx-pointer.x)*.08;pointer.y+=(pointer.ty-pointer.y)*.08;
   ctx.clearRect(0,0,width,height);
   const cx=width*.59,cy=height*.49,scale=Math.min(width,height)*.42;
   const projected=particles.map((p,i)=>{
    const a=p.phase+frame*p.speed*.22+scroll*.00012;
    const wave=Math.sin(a*1.7+p.x*9)*.13;
    const radius=.18+p.z*.8;
    const px=cx+Math.cos(a+p.x*5)*scale*radius*.82+(p.x-.5)*width*.28;
    const py=cy+Math.sin(a*1.25+p.y*7)*scale*.72+(p.y-.5)*height*.2+wave*scale;
    const dx=px-pointer.x,dy=py-pointer.y,d=Math.hypot(dx,dy);
    const influence=Math.max(0,1-d/190);
    const bend=influence*22;
    return {x:px+(dx/(d||1))*bend,y:py+(dy/(d||1))*bend,z:p.z,i};
   });
   // Fine connective filaments create the atmospheric, spatial field.
   for(let i=0;i<projected.length;i++){
    const p=projected[i];
    for(let j=i+1;j<Math.min(i+9,projected.length);j++){
     const q=projected[j],d=Math.hypot(p.x-q.x,p.y-q.y);
     if(d<52){
      ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
      ctx.strokeStyle="rgba(157,190,207,"+((1-d/52)*.13*p.z)+")";ctx.lineWidth=.55;ctx.stroke();
     }
    }
   }
   // Mouse/touch trails: luminous ribbons react to proximity, never block scrolling.
   if(pointer.x>-100){
    for(let k=0;k<5;k++){
     const t=frame*.32+k*1.23;
     ctx.beginPath();
     for(let s=0;s<=24;s++){
      const u=s/24,spread=(u-.5)*180;
      const x=pointer.x+spread;
      const y=pointer.y+Math.sin(u*7+t)*18+Math.cos(u*11-t)*9;
      if(s===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
     }
     ctx.strokeStyle=k%2?"rgba(114,180,205,.18)":"rgba(210,184,133,.18)";
     ctx.lineWidth=1.1+k*.2;ctx.stroke();
    }
   }
   for(const p of projected){
    const glow=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,3+p.z*5);
    glow.addColorStop(0,p.z>.78?"rgba(224,199,151,.9)":"rgba(155,196,214,.72)");
    glow.addColorStop(1,"rgba(92,151,179,0)");
    ctx.fillStyle=glow;ctx.beginPath();ctx.arc(p.x,p.y,3+p.z*5,0,Math.PI*2);ctx.fill();
   }
   if(!reduce)raf=requestAnimationFrame(draw);
  };
  if(reduce){draw(0)}else{raf=requestAnimationFrame(draw)}
  return()=>{cancelAnimationFrame(raf);ro.disconnect();window.removeEventListener("pointermove",move);window.removeEventListener("pointerleave",leave);window.removeEventListener("scroll",onScroll)};
 },[]);
 return <canvas ref={ref} className="active-canvas" aria-hidden="true"/>;
}
